import { CartSummary } from '../models/cart';
import { DatabaseConnection, getDatabase } from '../db/sqlite';
import { ValidationError, NotFoundError, handleDatabaseError } from '../utils/errors';

export class CartRepository {
  constructor(private db: DatabaseConnection) {}

  private validateCartKey(cartKey: string): void {
    if (!cartKey || cartKey.length > 128) {
      throw new ValidationError('Cart key is required and must be at most 128 characters');
    }
  }

  private validateQuantity(quantity: number): void {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new ValidationError('Quantity must be a positive integer');
    }
  }

  async get(cartKey: string): Promise<CartSummary> {
    this.validateCartKey(cartKey);
    try {
      const rows = await this.db.all<{
        cart_key: string;
        product_id: number;
        quantity: number;
        name: string;
        description: string;
        price: number;
        discount: number;
        unit: string;
        img_name: string;
      }>(
        `SELECT ci.cart_key, ci.product_id, ci.quantity,
                p.name, p.description, p.price, p.discount, p.unit, p.img_name
         FROM cart_items ci
         JOIN products p ON p.product_id = ci.product_id
         WHERE ci.cart_key = ?
         ORDER BY p.name`,
        [cartKey],
      );

      const items = rows.map((row) => {
        const discount = row.discount || 0;
        const unitPrice = row.price * (1 - discount);
        return {
          cartKey: row.cart_key,
          productId: row.product_id,
          quantity: row.quantity,
          name: row.name,
          description: row.description || '',
          price: row.price,
          discount,
          unit: row.unit,
          imgName: row.img_name || '',
          lineTotal: unitPrice * row.quantity,
        };
      });

      return {
        items,
        total: items.reduce((sum, item) => sum + item.lineTotal, 0),
      };
    } catch (error) {
      handleDatabaseError(error);
    }
  }

  async add(cartKey: string, productId: number, quantity: number): Promise<CartSummary> {
    this.validateCartKey(cartKey);
    this.validateQuantity(quantity);
    if (!Number.isInteger(productId) || productId <= 0) {
      throw new ValidationError('Product ID must be a positive integer');
    }

    try {
      const product = await this.db.get<{ product_id: number }>(
        'SELECT product_id FROM products WHERE product_id = ?',
        [productId],
      );
      if (!product) {
        throw new NotFoundError('Product', productId);
      }

      await this.db.run(
        `INSERT INTO cart_items (cart_key, product_id, quantity)
         VALUES (?, ?, ?)
         ON CONFLICT(cart_key, product_id)
         DO UPDATE SET quantity = quantity + excluded.quantity, updated_at = CURRENT_TIMESTAMP`,
        [cartKey, productId, quantity],
      );
      return this.get(cartKey);
    } catch (error) {
      handleDatabaseError(error);
    }
  }

  async update(cartKey: string, productId: number, quantity: number): Promise<CartSummary> {
    this.validateCartKey(cartKey);
    this.validateQuantity(quantity);
    try {
      const result = await this.db.run(
        'UPDATE cart_items SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE cart_key = ? AND product_id = ?',
        [quantity, cartKey, productId],
      );
      if (result.changes === 0) {
        throw new NotFoundError('Cart item', productId);
      }
      return this.get(cartKey);
    } catch (error) {
      handleDatabaseError(error);
    }
  }

  async remove(cartKey: string, productId: number): Promise<CartSummary> {
    this.validateCartKey(cartKey);
    try {
      const result = await this.db.run(
        'DELETE FROM cart_items WHERE cart_key = ? AND product_id = ?',
        [cartKey, productId],
      );
      if (result.changes === 0) {
        throw new NotFoundError('Cart item', productId);
      }
      return this.get(cartKey);
    } catch (error) {
      handleDatabaseError(error);
    }
  }

  async checkout(cartKey: string, branchId: number = 1): Promise<{ orderId: number; total: number }> {
    this.validateCartKey(cartKey);
    try {
      const summary = await this.get(cartKey);
      if (summary.items.length === 0) {
        throw new ValidationError('Cart is empty');
      }

      const branch = await this.db.get<{ branch_id: number }>(
        'SELECT branch_id FROM branches WHERE branch_id = ?',
        [branchId],
      );
      if (!branch) {
        throw new NotFoundError('Branch', branchId);
      }

      const transaction = this.db.db.transaction(() => {
        const orderDate = new Date().toISOString();
        const orderResult = this.db.db.prepare(
          `INSERT INTO orders (branch_id, order_date, name, description, status)
           VALUES (?, ?, ?, ?, ?)`,
        ).run(branchId, orderDate, 'Web cart order', 'Created from the shopping cart', 'pending');

        const orderId = Number(orderResult.lastInsertRowid);
        const detailStatement = this.db.db.prepare(
          `INSERT INTO order_details (order_id, product_id, quantity, unit_price, notes)
           VALUES (?, ?, ?, ?, ?)`,
        );

        for (const item of summary.items) {
          detailStatement.run(
            orderId,
            item.productId,
            item.quantity,
            item.price * (1 - item.discount),
            null,
          );
        }

        this.db.db.prepare('DELETE FROM cart_items WHERE cart_key = ?').run(cartKey);
        return { orderId, total: summary.total };
      });

      return transaction();
    } catch (error) {
      handleDatabaseError(error);
    }
  }
}

let cartRepo: CartRepository | null = null;

export async function getCartRepository(isTest: boolean = false): Promise<CartRepository> {
  const isTestEnv = isTest || process.env.NODE_ENV === 'test' || process.env.VITEST === 'true';
  if (isTestEnv) {
    return new CartRepository(await getDatabase(true));
  }
  if (!cartRepo) {
    cartRepo = new CartRepository(await getDatabase(false));
  }
  return cartRepo;
}

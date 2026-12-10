/**
 * @swagger
 * components:
 *   schemas:
 *     CartItem:
 *       type: object
 *       required: [cartKey, productId, quantity, name, price, lineTotal]
 *       properties:
 *         cartKey:
 *           type: string
 *         productId:
 *           type: integer
 *         quantity:
 *           type: integer
 *         name:
 *           type: string
 *         description:
 *           type: string
 *         price:
 *           type: number
 *         discount:
 *           type: number
 *         unit:
 *           type: string
 *         imgName:
 *           type: string
 *         lineTotal:
 *           type: number
 *     CartSummary:
 *       type: object
 *       required: [items, total]
 *       properties:
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/CartItem'
 *         total:
 *           type: number
 */
export interface CartItem {
  cartKey: string;
  productId: number;
  quantity: number;
  name: string;
  description: string;
  price: number;
  discount: number;
  unit: string;
  imgName: string;
  lineTotal: number;
}

export interface CartSummary {
  items: CartItem[];
  total: number;
}

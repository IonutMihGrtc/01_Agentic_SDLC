import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import express from 'express';
import request from 'supertest';
import cartRouter from './cart';
import { closeDatabase, getDatabase } from '../db/sqlite';
import { runMigrations } from '../db/migrate';
import { errorHandler } from '../utils/errors';

let app: express.Express;

describe('Cart API', () => {
  beforeEach(async () => {
    await closeDatabase();
    await getDatabase(true);
    await runMigrations(true);

    const db = await getDatabase(true);
    await db.run(
      'INSERT INTO suppliers (supplier_id, name, description, contact_person, email, phone, active, verified) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [1, 'Test Supplier', 'Test', 'Test Person', 'test@example.com', '555-0100', 1, 1],
    );
    await db.run(
      `INSERT INTO products (product_id, supplier_id, name, description, price, sku, unit, img_name, discount)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [1, 1, 'Test Product', 'Description', 100, 'TEST-1', 'piece', 'test.png', 0.1],
    );
    await db.run(
      'INSERT INTO headquarters (headquarters_id, name) VALUES (?, ?)',
      [1, 'Test HQ'],
    );
    await db.run(
      `INSERT INTO branches (branch_id, headquarters_id, name, description, address, contact_person, email, phone)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [1, 1, 'Test Branch', 'Test', 'Test address', 'Test Person', 'branch@example.com', '555-0101'],
    );

    app = express();
    app.use(express.json());
    app.use('/cart', cartRouter);
    app.use(errorHandler);
  });

  afterEach(async () => {
    await closeDatabase();
  });

  it('adds an item and returns the accurate discounted total', async () => {
    const response = await request(app)
      .post('/cart/test-cart/items')
      .send({ productId: 1, quantity: 2 });

    expect(response.status).toBe(200);
    expect(response.body.total).toBe(180);
    expect(response.body.items).toHaveLength(1);
    expect(response.body.items[0]).toMatchObject({ productId: 1, quantity: 2, lineTotal: 180 });
  });

  it('rejects quantities that are not positive integers', async () => {
    const response = await request(app)
      .post('/cart/test-cart/items')
      .send({ productId: 1, quantity: 0 });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('updates and removes cart items', async () => {
    await request(app).post('/cart/test-cart/items').send({ productId: 1, quantity: 1 });

    const updated = await request(app)
      .put('/cart/test-cart/items/1')
      .send({ quantity: 3 });
    expect(updated.status).toBe(200);
    expect(updated.body.total).toBe(270);

    const removed = await request(app).delete('/cart/test-cart/items/1');
    expect(removed.status).toBe(200);
    expect(removed.body).toEqual({ items: [], total: 0 });
  });

  it('checks out transactionally and clears the cart', async () => {
    await request(app).post('/cart/test-cart/items').send({ productId: 1, quantity: 2 });

    const checkout = await request(app)
      .post('/cart/test-cart/checkout')
      .send({ branchId: 1 });

    expect(checkout.status).toBe(201);
    expect(checkout.body.total).toBe(180);
    expect(checkout.body.orderId).toBeGreaterThan(0);

    const emptyCart = await request(app).get('/cart/test-cart');
    expect(emptyCart.body).toEqual({ items: [], total: 0 });
  });
});

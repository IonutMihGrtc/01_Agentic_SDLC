/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: API endpoints for shopping cart state
 */
import express from 'express';
import { getCartRepository } from '../repositories/cartRepo';
import { ValidationError } from '../utils/errors';

const router = express.Router();

router.get('/:cartKey', async (req, res, next) => {
  try {
    const cart = await (await getCartRepository()).get(req.params.cartKey);
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

router.post('/:cartKey/items', async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    if (typeof productId !== 'number' || typeof quantity !== 'number') {
      throw new ValidationError('Product ID and quantity must be numbers');
    }
    const cart = await (await getCartRepository()).add(req.params.cartKey, productId, quantity);
    res.status(200).json(cart);
  } catch (error) {
    next(error);
  }
});

router.put('/:cartKey/items/:productId', async (req, res, next) => {
  try {
    const productId = Number(req.params.productId);
    const { quantity } = req.body;
    if (typeof quantity !== 'number') {
      throw new ValidationError('Quantity must be a number');
    }
    const cart = await (await getCartRepository()).update(req.params.cartKey, productId, quantity);
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

router.delete('/:cartKey/items/:productId', async (req, res, next) => {
  try {
    const cart = await (await getCartRepository()).remove(
      req.params.cartKey,
      Number(req.params.productId),
    );
    res.json(cart);
  } catch (error) {
    next(error);
  }
});

router.post('/:cartKey/checkout', async (req, res, next) => {
  try {
    const branchId = req.body.branchId ?? 1;
    if (typeof branchId !== 'number') {
      throw new ValidationError('Branch ID must be a number');
    }
    const result = await (await getCartRepository()).checkout(req.params.cartKey, branchId);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
});

export default router;

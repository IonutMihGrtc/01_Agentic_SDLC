import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import axios from 'axios';
import { api } from '../api/config';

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

interface CartSummary {
  items: CartItem[];
  total: number;
}

interface CartContextType {
  cartKey: string;
  items: CartItem[];
  total: number;
  itemCount: number;
  addItem: (productId: number, quantity: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  removeItem: (productId: number) => Promise<void>;
  checkout: (branchId?: number) => Promise<{ orderId: number; total: number }>;
  refresh: () => Promise<void>;
}

const CartContext = createContext<CartContextType | null>(null);

function getCartKey(): string {
  const existing = localStorage.getItem('octocat-cart-key');
  if (existing) return existing;
  const generated =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `cart-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  localStorage.setItem('octocat-cart-key', generated);
  return generated;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartKey] = useState(getCartKey);
  const [items, setItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);

  const applySummary = (summary: CartSummary) => {
    setItems(summary.items);
    setTotal(summary.total);
  };

  const refresh = async () => {
    const { data } = await axios.get<CartSummary>(
      `${api.baseURL}${api.endpoints.cart}/${encodeURIComponent(cartKey)}`,
    );
    applySummary(data);
  };

  useEffect(() => {
    void refresh();
  }, [cartKey]);

  const addItem = async (productId: number, quantity: number) => {
    const { data } = await axios.post<CartSummary>(
      `${api.baseURL}${api.endpoints.cart}/${encodeURIComponent(cartKey)}/items`,
      { productId, quantity },
    );
    applySummary(data);
  };

  const updateQuantity = async (productId: number, quantity: number) => {
    const { data } = await axios.put<CartSummary>(
      `${api.baseURL}${api.endpoints.cart}/${encodeURIComponent(cartKey)}/items/${productId}`,
      { quantity },
    );
    applySummary(data);
  };

  const removeItem = async (productId: number) => {
    const { data } = await axios.delete<CartSummary>(
      `${api.baseURL}${api.endpoints.cart}/${encodeURIComponent(cartKey)}/items/${productId}`,
    );
    applySummary(data);
  };

  const checkout = async (branchId = 1) => {
    const { data } = await axios.post<{ orderId: number; total: number }>(
      `${api.baseURL}${api.endpoints.cart}/${encodeURIComponent(cartKey)}/checkout`,
      { branchId },
    );
    await refresh();
    return data;
  };

  const itemCount = useMemo(
    () => items.reduce((count, item) => count + item.quantity, 0),
    [items],
  );

  return (
    <CartContext.Provider
      value={{ cartKey, items, total, itemCount, addItem, updateQuantity, removeItem, checkout, refresh }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}

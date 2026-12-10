import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import { useTheme } from '../../../context/ThemeContext';

export default function Checkout() {
  const { darkMode } = useTheme();
  const { items, total, checkout } = useCart();
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<{ orderId: number; total: number } | null>(null);

  const submit = async () => {
    setError('');
    try {
      setConfirmed(await checkout(1));
    } catch (err) {
      const response = typeof err === 'object' && err !== null && 'response' in err
        ? (err as { response?: { data?: { error?: { message?: string } } } }).response
        : undefined;
      setError(response?.data?.error?.message || 'Checkout failed');
    }
  };

  if (confirmed) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-dark' : 'bg-gray-100'} pt-20 px-4`}>
        <div className={`max-w-xl mx-auto rounded-lg p-8 text-center ${darkMode ? 'bg-gray-800 text-light' : 'bg-white text-gray-800'} shadow-sm`}>
          <h1 className="text-3xl font-bold text-primary mb-4">Order confirmed</h1>
          <p>Order #{confirmed.orderId} was placed for ${confirmed.total.toFixed(2)}.</p>
          <Link to="/products" className="inline-block mt-6 bg-primary text-white px-5 py-2 rounded-lg">Continue shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-dark' : 'bg-gray-100'} pt-20 px-4 pb-16`}>
      <div className={`max-w-xl mx-auto rounded-lg p-8 ${darkMode ? 'bg-gray-800 text-light' : 'bg-white text-gray-800'} shadow-sm`}>
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>
        {items.length === 0 ? (
          <>
            <p className="mb-4">Your cart is empty.</p>
            <Link to="/cart" className="text-primary">Return to cart</Link>
          </>
        ) : (
          <>
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
              {items.reduce((count, item) => count + item.quantity, 0)} items
            </p>
            {error && <p role="alert" className="text-red-500 mb-4">{error}</p>}
            <div className="flex justify-between items-center mb-6">
              <span>Total</span>
              <strong className="text-2xl text-primary">${total.toFixed(2)}</strong>
            </div>
            <button onClick={() => void submit()} className="w-full bg-primary hover:bg-accent text-white px-4 py-3 rounded-lg">
              Place Order
            </button>
          </>
        )}
      </div>
    </div>
  );
}

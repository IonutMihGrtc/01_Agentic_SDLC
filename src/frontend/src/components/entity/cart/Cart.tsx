import { Link } from 'react-router-dom';
import { useTheme } from '../../../context/ThemeContext';
import { useCart } from '../../../context/CartContext';
import { useState } from 'react';

export default function Cart() {
  const { darkMode } = useTheme();
  const { items, total, updateQuantity, removeItem } = useCart();
  const [error, setError] = useState('');

  const changeQuantity = async (productId: number, quantity: number) => {
    setError('');
    try {
      await updateQuantity(productId, quantity);
    } catch (err) {
      setError(axiosErrorMessage(err));
    }
  };

  const remove = async (productId: number) => {
    setError('');
    try {
      await removeItem(productId);
    } catch (err) {
      setError(axiosErrorMessage(err));
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-dark' : 'bg-gray-100'} pt-20 pb-16 px-4`}>
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className={`text-3xl font-bold ${darkMode ? 'text-light' : 'text-gray-800'}`}>My Cart</h1>
        {error && <p role="alert" className="text-red-500">{error}</p>}

        {items.length === 0 ? (
          <div className={`${darkMode ? 'bg-gray-800 text-light' : 'bg-white text-gray-800'} rounded-lg p-10 text-center shadow-sm`}>
            <p className="text-lg mb-4">Your cart is empty.</p>
            <Link to="/products" className="inline-block bg-primary hover:bg-accent text-white px-5 py-2 rounded-lg">
              Browse products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_18rem] gap-6">
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.productId} className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-4 shadow-sm flex gap-4 items-center`}>
                  <img src={`/${item.imgName}`} alt={item.name} className="w-24 h-24 object-contain" />
                  <div className="flex-grow">
                    <h2 className={`font-semibold ${darkMode ? 'text-light' : 'text-gray-800'}`}>{item.name}</h2>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                      ${(item.price * (1 - item.discount)).toFixed(2)} / {item.unit}
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <button
                        onClick={() => void changeQuantity(item.productId, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 rounded border disabled:opacity-40"
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        -
                      </button>
                      <span aria-label={`${item.name} quantity`}>{item.quantity}</span>
                      <button
                        onClick={() => void changeQuantity(item.productId, item.quantity + 1)}
                        className="w-8 h-8 rounded border"
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-primary font-bold">${item.lineTotal.toFixed(2)}</p>
                    <button onClick={() => void remove(item.productId)} className="text-sm text-red-500 mt-3">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <aside className={`${darkMode ? 'bg-gray-800 text-light' : 'bg-white text-gray-800'} rounded-lg p-6 h-fit shadow-sm`}>
              <h2 className="text-xl font-bold mb-4">Order summary</h2>
              <div className="flex justify-between mb-6">
                <span>Total</span>
                <strong className="text-primary">${total.toFixed(2)}</strong>
              </div>
              <Link to="/checkout" className="block text-center bg-primary hover:bg-accent text-white px-4 py-3 rounded-lg">
                Proceed to Checkout
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

function axiosErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'response' in error) {
    const response = (error as { response?: { data?: { error?: { message?: string } } } }).response;
    if (response?.data?.error?.message) return response.data.error.message;
  }
  return 'Unable to update the cart';
}

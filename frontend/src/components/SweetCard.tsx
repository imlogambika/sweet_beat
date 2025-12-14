import { motion } from 'framer-motion';
import { Sweet } from '../types';
import { useState } from 'react';
import { sweetsApi } from '../api/sweets';
import { PackingAnimation } from '../animations/PackingAnimation';

interface SweetCardProps {
  sweet: Sweet;
  onPurchaseComplete: () => void;
}

export const SweetCard = ({ sweet, onPurchaseComplete }: SweetCardProps) => {
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false);

  const handlePurchase = async () => {
    try {
      setIsPurchasing(true);
      await sweetsApi.purchase(sweet.id, { quantity: 1 });
      setShowAnimation(true);
    } catch (error) {
      alert('Purchase failed. Please try again.');
      setIsPurchasing(false);
    }
  };

  const handleAnimationComplete = () => {
    setShowAnimation(false);
    setIsPurchasing(false);
    onPurchaseComplete();
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
        className="bg-white rounded-xl p-6 shadow-md transition-shadow"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800">{sweet.name}</h3>
          <span className="px-3 py-1 bg-sweet-purple text-white rounded-full text-sm">
            {sweet.category}
          </span>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <p className="text-2xl font-bold text-sweet-pink">${sweet.price}</p>
          <p className={`text-sm ${sweet.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {sweet.quantity > 0 ? `${sweet.quantity} in stock` : 'Out of stock'}
          </p>
        </div>

        <button
          onClick={handlePurchase}
          disabled={sweet.quantity === 0 || isPurchasing}
          className={`w-full py-3 rounded-lg font-semibold transition-colors ${
            sweet.quantity === 0 || isPurchasing
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-sweet-pink text-white hover:bg-pink-400'
          }`}
        >
          {isPurchasing ? 'Processing...' : sweet.quantity === 0 ? 'Out of Stock' : 'Purchase'}
        </button>
      </motion.div>

      {showAnimation && (
        <PackingAnimation sweetName={sweet.name} onComplete={handleAnimationComplete} />
      )}
    </>
  );
};

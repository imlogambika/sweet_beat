import { motion, useReducedMotion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface PackingAnimationProps {
  sweetName: string;
  onComplete: () => void;
}

export const PackingAnimation = ({ sweetName, onComplete }: PackingAnimationProps) => {
  const shouldReduceMotion = useReducedMotion();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      onComplete();
      return;
    }

    const timings = [400, 300, 500, 400, 500, 400];
    const timer = setTimeout(() => {
      if (stage < 5) {
        setStage(stage + 1);
      } else {
        onComplete();
      }
    }, timings[stage]);

    return () => clearTimeout(timer);
  }, [stage, shouldReduceMotion, onComplete]);

  if (shouldReduceMotion) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-8 rounded-lg">
          <p className="text-xl">Order confirmed! ✓</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="relative w-96 h-96">
        {/* Stage 1: Sweet moves to packing area */}
        {stage >= 0 && (
          <motion.div
            initial={{ scale: 1, x: -200, y: -100 }}
            animate={{ scale: 0.6, x: 0, y: 0 }}
            className="absolute top-20 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-20 h-20 bg-sweet-pink rounded-full flex items-center justify-center text-white font-bold">
              {sweetName[0]}
            </div>
          </motion.div>
        )}

        {/* Stage 2: Box appears */}
        {stage >= 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-40 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-32 h-24 border-4 border-sweet-purple rounded-lg" />
          </motion.div>
        )}

        {/* Stage 3: Sweet slides into box */}
        {stage >= 2 && (
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: 80 }}
            className="absolute top-20 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-20 h-20 bg-sweet-pink rounded-full flex items-center justify-center text-white font-bold opacity-50">
              {sweetName[0]}
            </div>
          </motion.div>
        )}

        {/* Stage 4: Tissue paper folds */}
        {stage >= 3 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            className="absolute top-36 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-sweet-cream opacity-70"
          />
        )}

        {/* Stage 5: Ribbon wraps */}
        {stage >= 4 && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '8rem' }}
            className="absolute top-52 left-1/2 transform -translate-x-1/2 h-2 bg-red-500"
          />
        )}

        {/* Stage 6: Success message */}
        {stage >= 5 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-72 left-1/2 transform -translate-x-1/2 bg-white px-6 py-3 rounded-lg shadow-lg"
          >
            <p className="text-xl font-semibold text-green-600">Order Packed! ✓</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

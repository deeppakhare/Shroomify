import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useShop();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const styles =
            toast.type === 'error'
              ? 'bg-red-950/95 text-red-50 border-red-800'
              : toast.type === 'info'
              ? 'bg-stone-900/95 text-stone-50 border-stone-700'
              : 'bg-emerald-950/95 text-emerald-50 border-emerald-800';

          const Icon =
            toast.type === 'error'
              ? AlertTriangle
              : toast.type === 'info'
              ? Info
              : CheckCircle;

          const iconColor =
            toast.type === 'error'
              ? 'text-red-400'
              : toast.type === 'info'
              ? 'text-amber-300'
              : 'text-emerald-400';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl backdrop-blur-md ${styles}`}
            >
              <Icon className={`h-5 w-5 flex-shrink-0 ${iconColor}`} />
              <p className="text-sm font-medium flex-1">{toast.message}</p>
              <button
                onClick={() => dismissToast(toast.id)}
                className="text-white/60 hover:text-white transition-colors p-0.5"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

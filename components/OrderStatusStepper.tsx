import React from 'react';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';
import { Order } from '../types';

export const OrderStatusStepper: React.FC<{ status: Order['status'] }> = ({ status }) => {
  const steps: Order['status'][] = ['Received', 'Harvested', 'Packed', 'Shipped', 'Delivered'];
  const currentStepIndex = Math.max(0, steps.indexOf(status));

  return (
    <div className="w-full py-5" aria-label={`Order status: ${status}`}>
      <div className="relative flex items-center justify-between">
        <div className="absolute left-4 right-4 top-4 h-1 bg-stone-200 z-0 rounded-full" />
        <div
          className="absolute left-4 top-4 h-1 bg-emerald-600 z-0 rounded-full transition-all duration-500"
          style={{ width: `calc(${(currentStepIndex / (steps.length - 1)) * 100}% - 2rem)` }}
        />

        {steps.map((step, index) => {
          const isCompleted = index <= currentStepIndex;
          return (
            <div key={step} className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${
                  isCompleted
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                    : 'bg-white border-stone-300 text-stone-400'
                }`}
              >
                {index === 0 && <Clock size={14} />}
                {index === 1 && <Package size={14} />}
                {index === 2 && <Package size={14} />}
                {index === 3 && <Truck size={14} />}
                {index === 4 && <CheckCircle size={14} />}
              </div>
              <span
                className={`text-[11px] sm:text-xs mt-1.5 font-medium ${
                  isCompleted ? 'text-emerald-800 font-semibold' : 'text-stone-400'
                }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

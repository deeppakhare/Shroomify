import React from 'react';

/** Lightweight skeleton shown while a lazy-loaded route chunk resolves. */
export const PageLoader: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    aria-label="Loading page"
    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse"
  >
    <div className="h-4 w-32 rounded-full bg-stone-200" />
    <div className="mt-4 h-9 w-72 max-w-full rounded-xl bg-stone-200" />
    <div className="mt-3 h-4 w-96 max-w-full rounded-full bg-stone-200/80" />

    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[0, 1, 2, 3, 4, 5].map((item) => (
        <div
          key={item}
          className="bg-white border border-stone-200 rounded-2xl overflow-hidden"
        >
          <div className="aspect-[4/3] bg-stone-200/80" />
          <div className="p-5 space-y-3">
            <div className="h-3 w-20 rounded-full bg-stone-200" />
            <div className="h-5 w-3/4 rounded-lg bg-stone-200" />
            <div className="h-3 w-full rounded-full bg-stone-200/80" />
            <div className="h-3 w-2/3 rounded-full bg-stone-200/80" />
            <div className="pt-3 flex items-center justify-between">
              <div className="h-6 w-16 rounded-lg bg-stone-200" />
              <div className="h-9 w-24 rounded-xl bg-stone-200" />
            </div>
          </div>
        </div>
      ))}
    </div>
    <span className="sr-only">Loading…</span>
  </div>
);

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Search, TrendingUp, X } from 'lucide-react';
import { Product } from '../types';
import { SmartImage } from './SmartImage';
import { formatINR, getPricing } from '../utils/pricing';

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  products: Product[];
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  /** Optional callback when a suggestion is chosen (before navigating). */
  onSelect?: (product: Product) => void;
}

const MAX_SUGGESTIONS = 6;

function matchesQuery(product: Product, query: string): boolean {
  const needle = query.toLowerCase();
  return (
    product.name.toLowerCase().includes(needle) ||
    product.category.toLowerCase().includes(needle) ||
    product.description.toLowerCase().includes(needle)
  );
}

/**
 * Catalog search input with keyboard-accessible autocomplete. With an empty
 * query it surfaces top-rated products as "Popular right now" shortcuts.
 */
export const SearchBox: React.FC<SearchBoxProps> = ({
  value,
  onChange,
  products,
  placeholder = 'Search mushrooms, kits, pantry...',
  className = '',
  inputClassName = '',
  onSelect,
}) => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const query = value.trim();

  const suggestions = useMemo<Product[]>(() => {
    if (!query) {
      return [...products]
        .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
        .slice(0, 4);
    }
    return products.filter((p) => matchesQuery(p, query)).slice(0, MAX_SUGGESTIONS);
  }, [products, query]);

  const showPanel = isOpen && suggestions.length > 0;

  useEffect(() => {
    setActiveIndex(-1);
  }, [value, isOpen]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  const choose = (product: Product) => {
    onSelect?.(product);
    setIsOpen(false);
    setActiveIndex(-1);
    inputRef.current?.blur();
    navigate(`/product/${product.id}`);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (!showPanel) {
      if (event.key === 'ArrowDown' && suggestions.length > 0) {
        event.preventDefault();
        setIsOpen(true);
        setActiveIndex(0);
      }
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();
      const target = suggestions[activeIndex];
      if (target) choose(target);
    }
  };

  const optionId = (productId: string) => `${listboxId}-option-${productId}`;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <Search className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-label="Search products"
        aria-autocomplete="list"
        aria-expanded={showPanel}
        aria-controls={listboxId}
        aria-activedescendant={
          showPanel && activeIndex >= 0 ? optionId(suggestions[activeIndex].id) : undefined
        }
        autoComplete="off"
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={
          inputClassName ||
          'w-full pl-9 pr-9 py-2.5 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600'
        }
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange('');
            inputRef.current?.focus();
          }}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 z-10"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {showPanel && (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Product suggestions"
          className="absolute left-0 right-0 mt-2 bg-white border border-stone-200 rounded-2xl shadow-xl overflow-hidden z-[60]"
        >
          <p className="flex items-center gap-1.5 px-3.5 pt-3 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-stone-400">
            {query ? (
              <>Suggestions for “{query}”</>
            ) : (
              <>
                <TrendingUp className="h-3 w-3 text-emerald-700" /> Popular right now
              </>
            )}
          </p>
          <ul className="max-h-[340px] overflow-y-auto py-1">
            {suggestions.map((product, index) => {
              const pricing = getPricing(product);
              const active = index === activeIndex;
              return (
                <li key={product.id} role="presentation">
                  <button
                    id={optionId(product.id)}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => choose(product)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-left transition-colors ${
                      active ? 'bg-emerald-50' : 'hover:bg-stone-50'
                    }`}
                  >
                    <span className="w-10 h-10 rounded-lg overflow-hidden bg-stone-100 border border-stone-200 flex-shrink-0">
                      <SmartImage
                        src={product.image}
                        alt=""
                        widths={[80, 160]}
                        sizes="40px"
                        className="w-full h-full object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-stone-900 truncate">
                        {product.name}
                      </span>
                      <span className="block text-[11px] text-stone-500">
                        {product.category}
                        {product.stock === 0 ? ' • Out of stock' : ''}
                      </span>
                    </span>
                    <span className="text-right flex-shrink-0">
                      <span className="block text-sm font-bold text-stone-900">
                        {formatINR(pricing.price)}
                      </span>
                      {pricing.mrp && (
                        <span className="block text-[10px] text-stone-400 line-through">
                          {formatINR(pricing.mrp)}
                        </span>
                      )}
                    </span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 flex-shrink-0 ${
                        active ? 'text-emerald-700' : 'text-stone-300'
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

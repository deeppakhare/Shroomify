import React, { ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home, ShoppingBag } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  /** Changing this value (e.g. route pathname) clears the error state. */
  resetKey?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Catches unexpected render errors in any route so shoppers get a friendly
 * recovery screen instead of a blank page. Resets automatically on navigation.
 */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Shroomify route error:', error, info.componentStack);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto mb-5">
          <AlertTriangle className="h-8 w-8" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
          Something Went Off The Farm
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1.5">
          This page hit an unexpected snag
        </h1>
        <p className="mt-3 text-sm sm:text-base text-stone-600">
          Your cart and saved items are safe on this device. Try loading the page again, or
          head back to the catalog to keep shopping.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
          <button
            type="button"
            onClick={this.handleRetry}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <RefreshCw className="h-4 w-4" /> Try Again
          </button>
          <a
            href="#/products"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-stone-300 bg-white text-stone-800 hover:bg-stone-50 text-sm font-semibold transition-colors"
          >
            <ShoppingBag className="h-4 w-4" /> Browse Catalog
          </a>
          <a
            href="#/"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-stone-300 bg-white text-stone-800 hover:bg-stone-50 text-sm font-semibold transition-colors"
          >
            <Home className="h-4 w-4" /> Home
          </a>
        </div>
      </div>
    );
  }
}

import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useShop } from '../context/ShopContext';
import { Product, BlogPost, Order } from '../types';
import { usePageMeta } from '../utils/seo';
import {
  Package,
  ShoppingBag,
  FileText,
  AlertTriangle,
  ShieldCheck,
  IndianRupee,
  RefreshCw,
  BarChart3,
  Search,
  Pencil,
  Trash2,
  Eye,
  Plus,
  Minus,
  ArrowRight,
  Calendar,
  CheckCircle,
  X,
} from 'lucide-react';

const ORDER_STAGES: Order['status'][] = ['Received', 'Harvested', 'Packed', 'Shipped', 'Delivered'];

const EMPTY_PRODUCT: Partial<Product> = {
  name: '',
  price: 180,
  category: 'Fresh',
  description: '',
  nutrition: '',
  image:
    'https://images.unsplash.com/photo-1595503487376-b5b6070632a9?auto=format&fit=crop&q=80&w=800',
  stock: 25,
  shelfLife: '5 Days',
  storage: 'Refrigerate in paper bag',
};

const EMPTY_BLOG: Partial<BlogPost> = {
  title: '',
  category: 'Health',
  image:
    'https://images.unsplash.com/photo-1599577741366-0775d742616a?auto=format&fit=crop&q=80&w=800',
  excerpt: '',
  content: '',
  author: 'Admin',
};

export const Admin: React.FC = () => {
  usePageMeta({
    title: 'Farm Admin Panel',
    description: 'Shroomify internal operations console.',
    noIndex: true,
  });
  const {
    user,
    orders,
    products,
    blogs,
    subscriptions,
    addProduct,
    updateProduct,
    deleteProduct,
    updateProductStock,
    updateOrderStatus,
    addBlog,
    deleteBlog,
    resetDemoData,
  } = useShop();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'blog'>('overview');

  // Inventory controls
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'out'>('all');
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [confirmDeleteProductId, setConfirmDeleteProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState<Partial<Product>>(EMPTY_PRODUCT);

  // Order controls
  const [orderStatusFilter, setOrderStatusFilter] = useState<'All' | Order['status']>('All');
  const [orderSearch, setOrderSearch] = useState('');

  // Blog controls
  const [blogForm, setBlogForm] = useState<Partial<BlogPost>>(EMPTY_BLOG);
  const [blogPreviewMode, setBlogPreviewMode] = useState(false);
  const [confirmDeleteBlogId, setConfirmDeleteBlogId] = useState<string | null>(null);

  const lowStockProducts = useMemo(() => products.filter((p) => p.stock < 20), [products]);
  const outOfStockCount = useMemo(() => products.filter((p) => p.stock === 0).length, [products]);
  const totalRevenue = useMemo(() => orders.reduce((sum, o) => sum + o.total, 0), [orders]);
  const avgOrderValue = orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;
  const pendingOrdersCount = useMemo(
    () => orders.filter((o) => o.status !== 'Delivered').length,
    [orders]
  );

  const categoryBreakdown = useMemo(() => {
    const map = new Map<string, { count: number; stock: number }>();
    products.forEach((p) => {
      const curr = map.get(p.category) || { count: 0, stock: 0 };
      map.set(p.category, { count: curr.count + 1, stock: curr.stock + p.stock });
    });
    const maxStock = Math.max(1, ...Array.from(map.values()).map((v) => v.stock));
    return Array.from(map.entries()).map(([category, stats]) => ({
      category,
      count: stats.count,
      stock: stats.stock,
      percent: Math.round((stats.stock / maxStock) * 100),
    }));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (productCategoryFilter !== 'All' && p.category !== productCategoryFilter) return false;
      if (stockFilter === 'low' && p.stock >= 20) return false;
      if (stockFilter === 'out' && p.stock > 0) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [products, productSearch, productCategoryFilter, stockFilter]);

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => {
      if (orderStatusFilter !== 'All' && o.status !== orderStatusFilter) return false;
      if (
        q &&
        !o.id.toLowerCase().includes(q) &&
        !(o.address || '').toLowerCase().includes(q) &&
        !o.userId.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [orders, orderStatusFilter, orderSearch]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white border border-stone-200 rounded-2xl text-center shadow-xs">
        <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-stone-900 mb-2">Admin Access Required</h2>
        <p className="text-sm text-stone-600 mb-6">
          Please sign in with the Demo Admin toggle enabled to manage inventory, orders, and blog posts.
        </p>
        <Link
          to="/login"
          className="inline-block w-full py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) return;

    if (editingProductId) {
      const existing = products.find((p) => p.id === editingProductId);
      if (existing) {
        updateProduct({
          ...existing,
          ...productForm,
          id: existing.id,
          price: Number(productForm.price),
          stock: Number(productForm.stock ?? 0),
        } as Product);
      }
      setEditingProductId(null);
      setProductForm(EMPTY_PRODUCT);
      return;
    }

    addProduct({
      ...EMPTY_PRODUCT,
      ...productForm,
      id: Date.now().toString(),
      price: Number(productForm.price),
      stock: Number(productForm.stock ?? 0),
      rating: 5,
      reviews: 0,
      reviewsList: [],
    } as Product);
    setProductForm(EMPTY_PRODUCT);
  };

  const startEditProduct = (product: Product) => {
    setEditingProductId(product.id);
    setProductForm({ ...product });
    setActiveTab('products');
  };

  const cancelEditProduct = () => {
    setEditingProductId(null);
    setProductForm(EMPTY_PRODUCT);
  };

  const handleAddBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.content) return;
    addBlog({
      ...EMPTY_BLOG,
      ...blogForm,
      id: 'b' + Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
    } as BlogPost);
    setBlogForm(EMPTY_BLOG);
    setBlogPreviewMode(false);
  };

  const getNextStage = (status: Order['status']): Order['status'] | null => {
    const idx = ORDER_STAGES.indexOf(status);
    if (idx === -1 || idx >= ORDER_STAGES.length - 1) return null;
    return ORDER_STAGES[idx + 1];
  };

  const statusPillClass = (status: Order['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Shipped':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'Packed':
      case 'Harvested':
        return 'bg-amber-100 text-amber-900 border-amber-200';
      default:
        return 'bg-stone-100 text-stone-800 border-stone-200';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Console Header */}
      <div className="mb-8 pb-6 border-b border-stone-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" /> Operations Console
            </span>
            <span className="text-xs text-stone-500">{user.email}</span>
          </div>
          <h1 className="text-3xl font-bold text-stone-900">Farm Admin Dashboard</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
          >
            <Eye className="h-3.5 w-3.5" /> View Storefront
          </Link>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Reset Demo Data
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">Catalog SKUs</span>
            <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Package className="h-4 w-4" />
            </span>
          </div>
          <p className="text-2xl font-bold text-stone-900 mt-2">{products.length}</p>
          <p className="text-xs text-stone-500 mt-1">
            {categoryBreakdown.length} categories • {outOfStockCount} out of stock
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveTab('products');
            setStockFilter('low');
          }}
          className="text-left bg-white border border-stone-200 hover:border-amber-300 rounded-2xl p-5 shadow-xs transition-colors"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">Low Stock Alerts</span>
            <span className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <AlertTriangle className="h-4 w-4" />
            </span>
          </div>
          <p className="text-2xl font-bold text-stone-900 mt-2">{lowStockProducts.length}</p>
          <p className="text-xs text-amber-700 font-medium mt-1">
            {lowStockProducts.length > 0 ? 'Click to review items < 20' : 'All items well stocked'}
          </p>
        </button>

        <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">Total Orders</span>
            <span className="w-8 h-8 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center">
              <ShoppingBag className="h-4 w-4" />
            </span>
          </div>
          <p className="text-2xl font-bold text-stone-900 mt-2">{orders.length}</p>
          <p className="text-xs text-stone-500 mt-1">
            {pendingOrdersCount} active • {subscriptions.length} subscription(s)
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-stone-500">Gross Revenue</span>
            <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
              <IndianRupee className="h-4 w-4" />
            </span>
          </div>
          <p className="text-2xl font-bold text-stone-900 mt-2">₹{totalRevenue}</p>
          <p className="text-xs text-stone-500 mt-1">Avg order value: ₹{avgOrderValue}</p>
        </div>
      </div>

      {/* Main Tab Switcher */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-stone-200 pb-4">
        {[
          { key: 'overview', label: 'Overview & Analytics', icon: BarChart3 },
          { key: 'products', label: `Inventory (${products.length})`, icon: Package },
          { key: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
          { key: 'blog', label: `Blog & Content (${blogs.length})`, icon: FileText },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key as any)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === tab.key
                ? 'bg-stone-900 text-white shadow-xs'
                : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW & ANALYTICS */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Category Stock Health */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 shadow-xs">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-stone-900">Stock Health by Category</h2>
                <p className="text-xs text-stone-500">Live unit distribution across your catalog</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('products')}
                className="text-xs font-semibold text-emerald-700 hover:underline inline-flex items-center gap-1"
              >
                Open Inventory <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="space-y-4">
              {categoryBreakdown.map((item) => (
                <div key={item.category}>
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-stone-800">
                      {item.category}{' '}
                      <span className="text-stone-400 font-normal">({item.count} SKUs)</span>
                    </span>
                    <span className="text-emerald-800">{item.stock} units</span>
                  </div>
                  <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 rounded-full transition-all duration-500"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Fulfillment Pipeline Summary */}
            <div className="mt-8 pt-6 border-t border-stone-100">
              <h3 className="text-sm font-bold text-stone-900 mb-3">Order Fulfillment Pipeline</h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {ORDER_STAGES.map((stage) => {
                  const count = orders.filter((o) => o.status === stage).length;
                  return (
                    <div
                      key={stage}
                      className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-center"
                    >
                      <p className="text-lg font-bold text-stone-900">{count}</p>
                      <p className="text-[11px] font-medium text-stone-500">{stage}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Low Stock Action Queue */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 shadow-xs flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-stone-900">Restock Queue</h2>
                <p className="text-xs text-stone-500">Products with fewer than 20 units left</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                {lowStockProducts.length}
              </span>
            </div>

            {lowStockProducts.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle className="h-9 w-9 text-emerald-600 mb-2" />
                <p className="text-sm font-semibold text-stone-800">Inventory looks healthy</p>
                <p className="text-xs text-stone-500 mt-1">No SKUs are below the 20-unit threshold.</p>
              </div>
            ) : (
              <ul className="divide-y divide-stone-100 flex-1">
                {lowStockProducts.map((item) => (
                  <li key={item.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 rounded-xl object-cover border border-stone-200 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-stone-900 truncate">{item.name}</p>
                        <p className="text-xs text-amber-700 font-medium">
                          {item.stock === 0 ? 'Out of stock' : `${item.stock} left`}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => updateProductStock(item.id, item.stock + 20)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold flex-shrink-0 transition-colors"
                    >
                      +20 Restock
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: INVENTORY MANAGEMENT */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Add / Edit Product Form */}
          <div className="lg:col-span-5 bg-white p-6 border border-stone-200 rounded-2xl shadow-xs">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-stone-900">
                {editingProductId ? 'Edit Product' : 'Add New Product'}
              </h2>
              {editingProductId && (
                <button
                  type="button"
                  onClick={cancelEditProduct}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 hover:text-stone-900"
                >
                  <X className="h-3.5 w-3.5" /> Cancel
                </button>
              )}
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              {productForm.image && (
                <div className="flex items-center gap-3 p-3 rounded-xl bg-stone-50 border border-stone-200">
                  <img
                    src={productForm.image}
                    alt="Product preview"
                    className="w-14 h-14 rounded-xl object-cover border border-stone-200 bg-white"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-stone-700 truncate">
                      {productForm.name || 'New SKU Preview'}
                    </p>
                    <p className="text-[11px] text-stone-500">
                      ₹{productForm.price || 0} • {productForm.category}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Product Name</label>
                <input
                  type="text"
                  className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  value={productForm.name || ''}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    min={1}
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={productForm.price ?? 0}
                    onChange={(e) =>
                      setProductForm({ ...productForm, price: Number(e.target.value) })
                    }
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Stock Qty</label>
                  <input
                    type="number"
                    min={0}
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={productForm.stock ?? 0}
                    onChange={(e) =>
                      setProductForm({ ...productForm, stock: Number(e.target.value) })
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Category</label>
                  <select
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={productForm.category || 'Fresh'}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                  >
                    <option>Fresh</option>
                    <option>Dried</option>
                    <option>Kits</option>
                    <option>Pantry</option>
                    <option>Health</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Shelf Life</label>
                  <input
                    type="text"
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={productForm.shelfLife || ''}
                    onChange={(e) => setProductForm({ ...productForm, shelfLife: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Image URL</label>
                <input
                  type="text"
                  className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  value={productForm.image || ''}
                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Nutrition Summary
                </label>
                <input
                  type="text"
                  placeholder="e.g. High in Protein, Vitamin D, and Iron."
                  className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  value={productForm.nutrition || ''}
                  onChange={(e) => setProductForm({ ...productForm, nutrition: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  value={productForm.description || ''}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm"
              >
                {editingProductId ? 'Save Product Changes' : 'Add to Catalog'}
              </button>
            </form>
          </div>

          {/* Inventory Table */}
          <div className="lg:col-span-7 bg-white p-6 border border-stone-200 rounded-2xl shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h2 className="text-xl font-bold text-stone-900">Catalog &amp; Stock</h2>
              <div className="flex flex-wrap gap-2">
                {(['all', 'low', 'out'] as const).map((filterKey) => (
                  <button
                    key={filterKey}
                    type="button"
                    onClick={() => setStockFilter(filterKey)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      stockFilter === filterKey
                        ? 'bg-emerald-700 text-white'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {filterKey === 'all'
                      ? 'All'
                      : filterKey === 'low'
                      ? 'Low (<20)'
                      : 'Out of Stock'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <div className="relative flex-1">
                <Search className="h-4 w-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search SKUs..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                />
              </div>
              <select
                value={productCategoryFilter}
                onChange={(e) => setProductCategoryFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-stone-300 rounded-xl bg-white text-stone-700"
              >
                <option value="All">All Categories</option>
                <option value="Fresh">Fresh</option>
                <option value="Dried">Dried</option>
                <option value="Kits">Kits</option>
                <option value="Pantry">Pantry</option>
                <option value="Health">Health</option>
              </select>
            </div>

            <div className="overflow-x-auto max-h-[540px] overflow-y-auto">
              <table className="min-w-full divide-y divide-stone-200">
                <thead className="bg-stone-50 sticky top-0 z-10">
                  <tr>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-3 py-3 text-right text-xs font-semibold text-stone-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-stone-100">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-stone-50/70">
                      <td className="px-3 py-3.5 text-sm">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-10 h-10 rounded-xl object-cover border border-stone-200 flex-shrink-0"
                          />
                          <div>
                            <div className="font-semibold text-stone-900">{product.name}</div>
                            <div className="text-xs text-stone-500">
                              ₹{product.price} • {product.category}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="px-3 py-3.5 whitespace-nowrap text-sm">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateProductStock(product.id, Math.max(0, product.stock - 10))
                            }
                            aria-label={`Decrease stock for ${product.name}`}
                            className="p-1 rounded-lg bg-stone-100 hover:bg-red-50 text-stone-600 hover:text-red-700"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span
                            className={`px-2.5 py-0.5 inline-flex text-xs font-bold rounded-full ${
                              product.stock === 0
                                ? 'bg-red-100 text-red-800'
                                : product.stock < 20
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {product.stock}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateProductStock(product.id, product.stock + 10)}
                            aria-label={`Increase stock for ${product.name}`}
                            className="p-1 rounded-lg bg-stone-100 hover:bg-emerald-50 text-stone-600 hover:text-emerald-700"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </td>

                      <td className="px-3 py-3.5 whitespace-nowrap text-right text-xs">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => startEditProduct(product)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold"
                          >
                            <Pencil className="h-3 w-3" /> Edit
                          </button>
                          {confirmDeleteProductId === product.id ? (
                            <button
                              type="button"
                              onClick={() => {
                                deleteProduct(product.id);
                                setConfirmDeleteProductId(null);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700"
                            >
                              Confirm
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteProductId(product.id)}
                              aria-label={`Delete ${product.name}`}
                              className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan={3} className="py-10 text-center text-sm text-stone-500">
                        No products match your inventory filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ORDERS */}
      {activeTab === 'orders' && (
        <div className="bg-white border border-stone-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-stone-200 bg-stone-50/70 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {(['All', ...ORDER_STAGES] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setOrderStatusFilter(status)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    orderStatusFilter === status
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-64">
              <Search className="h-4 w-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder="Search order ID or address..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
              />
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="p-14 text-center text-stone-500 text-sm">
              {orders.length === 0
                ? 'No orders placed in this session yet. Place a test order from Checkout to manage fulfillment here.'
                : 'No orders match your selected filter.'}
            </div>
          ) : (
            <ul className="divide-y divide-stone-100">
              {filteredOrders.map((order) => {
                const nextStage = getNextStage(order.status);
                return (
                  <li
                    key={order.id}
                    className="px-6 py-5 hover:bg-stone-50/60 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-sm font-bold text-emerald-800">
                          Order #{order.id.slice(-6)}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${statusPillClass(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                        <span className="text-xs text-stone-400">{order.date}</span>
                        <span className="text-xs text-stone-500">• Customer: {order.userId}</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {order.items.map((item, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 text-xs font-medium"
                          >
                            {item.name} × {item.quantity}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs text-stone-500">
                        <span className="font-semibold text-stone-800">₹{order.total}</span> •{' '}
                        {order.paymentMethod} • Slot: {order.deliverySlot} • {order.address}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value as Order['status'])
                        }
                        aria-label={`Order status for ${order.id}`}
                        className="text-xs font-medium border border-stone-300 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                      >
                        {ORDER_STAGES.map((stage) => (
                          <option key={stage} value={stage}>
                            {stage}
                          </option>
                        ))}
                      </select>

                      {nextStage && (
                        <button
                          type="button"
                          onClick={() => updateOrderStatus(order.id, nextStage)}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
                        >
                          Mark {nextStage} <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {/* TAB 4: BLOG & CONTENT */}
      {activeTab === 'blog' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-white p-6 sm:p-7 border border-stone-200 rounded-2xl shadow-xs">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-stone-900">Publish New Blog Post</h2>
              <button
                type="button"
                onClick={() => setBlogPreviewMode((prev) => !prev)}
                className="px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-100"
              >
                {blogPreviewMode ? 'Edit Markdown' : 'Live Preview'}
              </button>
            </div>

            {blogPreviewMode ? (
              <div className="space-y-4">
                <div className="p-5 rounded-xl border border-stone-200 bg-stone-50/70">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-2">
                    {blogForm.category}
                  </span>
                  <h3 className="text-2xl font-bold text-stone-900 mb-2">
                    {blogForm.title || 'Untitled Post'}
                  </h3>
                  <p className="text-sm text-stone-600 mb-4">{blogForm.excerpt}</p>
                  <div className="prose prose-sm prose-stone max-w-none bg-white p-4 rounded-xl border border-stone-200">
                    <ReactMarkdown>{blogForm.content || '*Nothing written yet...*'}</ReactMarkdown>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleAddBlog} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Title</label>
                  <input
                    type="text"
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={blogForm.title || ''}
                    onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Category</label>
                    <select
                      className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                      value={blogForm.category || 'Health'}
                      onChange={(e) =>
                        setBlogForm({
                          ...blogForm,
                          category: e.target.value as BlogPost['category'],
                        })
                      }
                    >
                      <option>Health</option>
                      <option>Recipes</option>
                      <option>Farming</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Image URL
                    </label>
                    <input
                      type="text"
                      className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                      value={blogForm.image || ''}
                      onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Excerpt (Short Description)
                  </label>
                  <textarea
                    rows={2}
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={blogForm.excerpt || ''}
                    onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Content (Markdown Supported)
                  </label>
                  <textarea
                    rows={6}
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={blogForm.content || ''}
                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-stone-900 hover:bg-stone-800 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm"
                >
                  Publish Post
                </button>
              </form>
            )}
          </div>

          {/* Published Articles List */}
          <div className="lg:col-span-6 bg-white p-6 border border-stone-200 rounded-2xl shadow-xs">
            <h2 className="text-xl font-bold text-stone-900 mb-5">
              Published Articles ({blogs.length})
            </h2>
            <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
              {blogs.map((post) => (
                <div
                  key={post.id}
                  className="p-4 rounded-xl border border-stone-200 hover:border-stone-300 flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-14 h-14 rounded-xl object-cover border border-stone-200 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] text-stone-500 mb-0.5">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold uppercase">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" /> {post.date}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-stone-900 truncate">{post.title}</h3>
                      <p className="text-xs text-stone-600 line-clamp-2 mt-0.5">{post.excerpt}</p>
                    </div>
                  </div>

                  {confirmDeleteBlogId === post.id ? (
                    <button
                      type="button"
                      onClick={() => {
                        deleteBlog(post.id);
                        setConfirmDeleteBlogId(null);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold flex-shrink-0"
                    >
                      Confirm
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteBlogId(post.id)}
                      aria-label={`Delete ${post.title}`}
                      className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 flex-shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

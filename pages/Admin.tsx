import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Product, BlogPost, Order } from '../types';
import { Package, ShoppingBag, FileText, AlertTriangle, ShieldCheck, IndianRupee, RefreshCw } from 'lucide-react';

export const Admin: React.FC = () => {
  const { user, orders, addProduct, products, updateProductStock, updateOrderStatus, addBlog, resetDemoData } = useShop();
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'blog'>('products');

  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    price: 0,
    category: 'Fresh',
    description: '',
    nutrition: '',
    image:
      'https://images.unsplash.com/photo-1595503487376-b5b6070632a9?auto=format&fit=crop&q=80&w=800',
    stock: 0,
    shelfLife: '5 Days',
    storage: 'Cool dry place',
  });

  const [newBlog, setNewBlog] = useState<Partial<BlogPost>>({
    title: '',
    category: 'Health',
    image:
      'https://images.unsplash.com/photo-1599577741366-0775d742616a?auto=format&fit=crop&q=80&w=800',
    excerpt: '',
    content: '',
    author: 'Admin',
  });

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

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProduct.name && newProduct.price) {
      addProduct({
        ...newProduct,
        id: Date.now().toString(),
        rating: 5,
        reviews: 0,
        reviewsList: [],
      } as Product);
      setNewProduct({
        name: '',
        price: 0,
        category: 'Fresh',
        description: '',
        nutrition: '',
        image:
          'https://images.unsplash.com/photo-1595503487376-b5b6070632a9?auto=format&fit=crop&q=80&w=800',
        stock: 0,
        shelfLife: '5 Days',
        storage: 'Cool dry place',
      });
    }
  };

  const handleAddBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (newBlog.title && newBlog.content) {
      addBlog({
        ...newBlog,
        id: 'b' + Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
      } as BlogPost);
      setNewBlog({
        title: '',
        category: 'Health',
        image:
          'https://images.unsplash.com/photo-1599577741366-0775d742616a?auto=format&fit=crop&q=80&w=800',
        excerpt: '',
        content: '',
        author: 'Admin',
      });
    }
  };

  const lowStockCount = products.filter((p) => p.stock < 20).length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Operations Console
          </span>
          <h1 className="text-3xl font-bold text-stone-900 mt-1">Farm Admin Panel</h1>
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Reset Demo Data
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Catalog SKUs', value: products.length, icon: Package, tone: 'bg-emerald-50 text-emerald-700' },
          { label: 'Low Stock Alerts', value: lowStockCount, icon: AlertTriangle, tone: 'bg-amber-50 text-amber-700' },
          { label: 'Total Orders', value: orders.length, icon: ShoppingBag, tone: 'bg-stone-100 text-stone-700' },
          { label: 'Total Revenue', value: `₹${totalRevenue}`, icon: IndianRupee, tone: 'bg-emerald-50 text-emerald-800' },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-stone-500">{kpi.label}</span>
              <span className={`w-8 h-8 rounded-xl flex items-center justify-center ${kpi.tone}`}>
                <kpi.icon className="h-4 w-4" />
              </span>
            </div>
            <p className="text-2xl font-bold text-stone-900 mt-2">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-stone-200 pb-4">
        {[
          { key: 'products', label: 'Manage Inventory', icon: Package },
          { key: 'orders', label: `Manage Orders (${orders.length})`, icon: ShoppingBag },
          { key: 'blog', label: 'Publish Blog Post', icon: FileText },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              activeTab === tab.key
                ? 'bg-stone-900 text-white'
                : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Add Product Form */}
          <div className="bg-white p-6 sm:p-7 border border-stone-200 rounded-2xl shadow-xs">
            <h2 className="text-xl font-bold text-stone-900 mb-5">Add New Product</h2>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Product Name</label>
                <input
                  type="text"
                  className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    min={1}
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Stock Qty</label>
                  <input
                    type="number"
                    min={0}
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: Number(e.target.value) })}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Category</label>
                  <select
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  >
                    <option>Fresh</option>
                    <option>Dried</option>
                    <option>Kits</option>
                    <option>Pantry</option>
                    <option>Health</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Shelf Life</label>
                  <input
                    type="text"
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={newProduct.shelfLife}
                    onChange={(e) => setNewProduct({ ...newProduct, shelfLife: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2.5 rounded-xl transition-colors"
              >
                Add to Catalog
              </button>
            </form>
          </div>

          {/* Current Stock List */}
          <div className="bg-white p-6 sm:p-7 border border-stone-200 rounded-2xl shadow-xs">
            <h2 className="text-xl font-bold text-stone-900 mb-5">Current Stock Levels</h2>
            <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
              <table className="min-w-full divide-y divide-stone-200">
                <thead className="bg-stone-50 sticky top-0">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-stone-500 uppercase tracking-wider">
                      Adjust
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-stone-100">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-stone-50/70">
                      <td className="px-4 py-3.5 text-sm font-medium text-stone-900">
                        <div>{product.name}</div>
                        <div className="text-xs text-stone-400">₹{product.price} • {product.category}</div>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap text-sm">
                        <span
                          className={`px-2.5 py-0.5 inline-flex text-xs font-semibold rounded-full ${
                            product.stock < 20
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {product.stock}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap text-sm text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            onClick={() => updateProductStock(product.id, product.stock + 10)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-semibold text-xs hover:bg-emerald-100"
                          >
                            +10
                          </button>
                          <button
                            onClick={() => updateProductStock(product.id, Math.max(0, product.stock - 10))}
                            className="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 font-semibold text-xs hover:bg-red-100"
                          >
                            -10
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="bg-white border border-stone-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="px-6 py-4 border-b border-stone-200 bg-stone-50/70">
            <h3 className="text-lg font-bold text-stone-900">Customer Orders</h3>
          </div>
          {orders.length === 0 ? (
            <div className="p-12 text-center text-stone-500 text-sm">
              No orders placed in this session yet. Place a test order from Checkout to manage its status here.
            </div>
          ) : (
            <ul className="divide-y divide-stone-100">
              {orders.map((order) => (
                <li key={order.id} className="px-6 py-5 hover:bg-stone-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <p className="text-sm font-bold text-emerald-700">#{order.id.slice(-6)}</p>
                      <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800">
                        {order.status}
                      </span>
                      <span className="text-xs text-stone-400">{order.date}</span>
                    </div>
                    <p className="text-sm text-stone-700 mt-1.5 font-medium">
                      Total: ₹{order.total} • {order.items.length} line item(s) • {order.paymentMethod}
                    </p>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Slot: {order.deliverySlot} • {order.address}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="text-xs font-medium text-stone-500">Status:</label>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                      className="text-xs font-medium border border-stone-300 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    >
                      <option value="Received">Received</option>
                      <option value="Harvested">Harvested</option>
                      <option value="Packed">Packed</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {activeTab === 'blog' && (
        <div className="max-w-2xl">
          <div className="bg-white p-6 sm:p-7 border border-stone-200 rounded-2xl shadow-xs">
            <h2 className="text-xl font-bold text-stone-900 mb-5">Publish New Blog Post</h2>
            <form onSubmit={handleAddBlog} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Title</label>
                <input
                  type="text"
                  className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  value={newBlog.title}
                  onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Category</label>
                  <select
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={newBlog.category}
                    onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value as BlogPost['category'] })}
                  >
                    <option>Health</option>
                    <option>Recipes</option>
                    <option>Farming</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Image URL</label>
                  <input
                    type="text"
                    className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                    value={newBlog.image}
                    onChange={(e) => setNewBlog({ ...newBlog, image: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Excerpt (Short Description)
                </label>
                <textarea
                  rows={2}
                  className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  value={newBlog.excerpt}
                  onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">
                  Content (Markdown Supported)
                </label>
                <textarea
                  rows={6}
                  className="block w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  value={newBlog.content}
                  onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-stone-900 hover:bg-stone-800 text-white font-semibold py-2.5 rounded-xl transition-colors"
              >
                Publish Post
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Calendar, User, ArrowRight, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { BlogPost } from '../types';

export const Blog: React.FC = () => {
  const { blogs } = useShop();
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogPost['category']>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const categories: Array<'All' | BlogPost['category']> = ['All', 'Health', 'Recipes', 'Farming'];

  const filteredBlogs =
    selectedCategory === 'All'
      ? blogs
      : blogs.filter((post) => post.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          Journal &amp; Kitchen
        </span>
        <h1 className="text-4xl font-bold text-stone-900 mt-1">Mushroom Life Blog</h1>
        <p className="mt-3 text-base sm:text-lg text-stone-600">
          Recipes, nutrition guides, and vertical farming stories from our Pune team.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              selectedCategory === cat
                ? 'bg-emerald-700 text-white'
                : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredBlogs.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300 group"
          >
            <div className="relative aspect-[16/10] bg-stone-100 overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src={post.image}
                alt={post.title}
              />
              <span className="absolute top-3 right-3 bg-emerald-700 text-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full">
                {post.category}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center text-xs text-stone-500 mb-3 gap-4">
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-emerald-700" /> {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <User size={13} className="text-emerald-700" /> {post.author}
                </span>
              </div>

              <h3 className="text-xl font-bold text-stone-900 mb-2 group-hover:text-emerald-700 transition-colors">
                {post.title}
              </h3>
              <p className="text-stone-600 text-sm mb-5 flex-1 leading-relaxed">{post.excerpt}</p>

              <button
                type="button"
                onClick={() => setActivePost(post)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 pt-4 border-t border-stone-100 w-fit"
              >
                Read Article <ArrowRight size={15} />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActivePost(null)}
        >
          <div
            className="bg-white rounded-2xl border border-stone-200 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 bg-stone-100">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="absolute top-4 right-4 bg-white/90 hover:bg-white text-stone-800 p-2 rounded-full shadow-md"
              >
                <X size={18} />
              </button>
              <span className="absolute bottom-4 left-6 bg-emerald-700 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {activePost.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-4 text-xs text-stone-500 mb-3">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} /> {activePost.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <User size={14} /> {activePost.author}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-5">
                {activePost.title}
              </h2>
              <div className="prose prose-stone max-w-none text-stone-700 leading-relaxed">
                <ReactMarkdown>{activePost.content}</ReactMarkdown>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

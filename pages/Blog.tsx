import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import {
  Calendar,
  User,
  ArrowRight,
  X,
  Search,
  Clock,
  Bookmark,
  Share2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { AnimatePresence, motion } from 'motion/react';
import { BlogPost } from '../types';
import { usePageMeta } from '../utils/seo';

const SAVED_BLOGS_KEY = 'shroomify_v1_saved_blogs';

function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 180));
  return `${mins} min read`;
}

export const Blog: React.FC = () => {
  usePageMeta({
    title: 'Mushroom Life Blog',
    description:
      'Recipes, health guides and farming stories from the Shroomify Pune vertical farm.',
  });
  const { blogs, showToast } = useShop();
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Saved' | BlogPost['category']>(
    'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_BLOGS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_BLOGS_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    if (!activePost) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activePost]);

  const toggleSavePost = (postId: string, title?: string) => {
    const exists = savedIds.includes(postId);
    setSavedIds((prev) =>
      exists ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
    showToast(
      exists ? `Removed "${title || 'article'}" from saved` : `Saved "${title || 'article'}" for later`,
      exists ? 'info' : 'success'
    );
  };

  const handleShare = async (post: BlogPost) => {
    const shareUrl = `${window.location.origin}/#/blog`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${post.title} — ${shareUrl}`);
      }
      showToast('Article link copied to clipboard', 'success');
    } catch {
      showToast('Ready to share this article!', 'info');
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<'All' | 'Saved' | BlogPost['category'], number> = {
      All: blogs.length,
      Health: blogs.filter((b) => b.category === 'Health').length,
      Recipes: blogs.filter((b) => b.category === 'Recipes').length,
      Farming: blogs.filter((b) => b.category === 'Farming').length,
      Saved: blogs.filter((b) => savedIds.includes(b.id)).length,
    };
    return counts;
  }, [blogs, savedIds]);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogs.filter((post) => {
      if (selectedCategory === 'Saved' && !savedIds.includes(post.id)) return false;
      if (
        selectedCategory !== 'All' &&
        selectedCategory !== 'Saved' &&
        post.category !== selectedCategory
      ) {
        return false;
      }
      if (
        q &&
        !post.title.toLowerCase().includes(q) &&
        !post.excerpt.toLowerCase().includes(q) &&
        !post.author.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [blogs, selectedCategory, searchQuery, savedIds]);

  const showFeaturedHero =
    selectedCategory === 'All' && !searchQuery.trim() && filteredBlogs.length >= 2;
  const featuredPost = showFeaturedHero ? filteredBlogs[0] : null;
  const gridPosts = showFeaturedHero ? filteredBlogs.slice(1) : filteredBlogs;

  const activeIndex = activePost ? filteredBlogs.findIndex((p) => p.id === activePost.id) : -1;
  const prevPost = activeIndex > 0 ? filteredBlogs[activeIndex - 1] : null;
  const nextPost =
    activeIndex >= 0 && activeIndex < filteredBlogs.length - 1
      ? filteredBlogs[activeIndex + 1]
      : null;

  const categories: Array<'All' | BlogPost['category'] | 'Saved'> = [
    'All',
    'Health',
    'Recipes',
    'Farming',
    'Saved',
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {/* Editorial Masthead */}
      <div className="mb-10 pb-8 border-b border-stone-200 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700">
            <Sparkles className="h-3.5 w-3.5" /> Journal &amp; Kitchen
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-stone-900 mt-1.5">
            Mushroom Life Blog
          </h1>
          <p className="mt-3 text-base sm:text-lg text-stone-600 leading-relaxed">
            Nutrition science, everyday Indian oyster mushroom recipes, and sustainable vertical-farming stories from our Pune farm.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-72 flex-shrink-0">
          <Search className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles or authors..."
            aria-label="Search blog articles"
            className="w-full pl-9 pr-8 py-2.5 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {cat === 'Saved' && <Bookmark className="h-3.5 w-3.5" />}
                <span>{cat}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                    active ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'
                  }`}
                >
                  {categoryCounts[cat]}
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium text-stone-500">
          Showing {filteredBlogs.length} {filteredBlogs.length === 1 ? 'article' : 'articles'}
        </span>
      </div>

      {/* Featured Lead Story */}
      {featuredPost && (
        <section className="mb-12">
          <div
            onClick={() => setActivePost(featuredPost)}
            className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 cursor-pointer group"
          >
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-stone-100 overflow-hidden">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-4 left-4 bg-stone-950/80 backdrop-blur-xs text-amber-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Featured Story
              </span>
            </div>

            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-bold uppercase tracking-wider">
                    {featuredPost.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={13} className="text-emerald-700" />
                    {estimateReadTime(featuredPost.content)}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 group-hover:text-emerald-700 transition-colors leading-snug">
                  {featuredPost.title}
                </h2>
                <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-stone-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">
                    {featuredPost.author.slice(0, 1)}
                  </div>
                  <div className="text-xs">
                    <p className="font-semibold text-stone-900">{featuredPost.author}</p>
                    <p className="text-stone-400">{featuredPost.date}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 group-hover:bg-emerald-800 text-white text-xs font-semibold transition-colors">
                  Read Story <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Article Grid */}
      {filteredBlogs.length === 0 ? (
        <div className="text-center py-20 px-6 bg-white border border-dashed border-stone-300 rounded-2xl">
          <p className="text-stone-600 font-medium mb-3">
            {selectedCategory === 'Saved'
              ? 'You have not bookmarked any articles yet.'
              : 'No articles match your search or category filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors"
          >
            View All Articles
          </button>
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {gridPosts.map((post) => {
            const isSaved = savedIds.includes(post.id);
            return (
              <article
                key={post.id}
                className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300 group"
              >
                <div className="relative aspect-[16/10] bg-stone-100 overflow-hidden">
                  <img
                    onClick={() => setActivePost(post)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                    src={post.image}
                    alt={post.title}
                  />
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-stone-800 px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full pointer-events-none">
                    {post.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSavePost(post.id, post.title)}
                    aria-label={isSaved ? 'Remove bookmark' : 'Bookmark article'}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white backdrop-blur-xs flex items-center justify-center shadow-xs transition-colors"
                  >
                    <Bookmark
                      size={14}
                      className={isSaved ? 'text-emerald-700 fill-emerald-700' : 'text-stone-600'}
                    />
                  </button>
                </div>

                <div
                  onClick={() => setActivePost(post)}
                  className="p-6 flex-1 flex flex-col cursor-pointer"
                >
                  <div className="flex flex-wrap items-center text-xs text-stone-500 mb-3 gap-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={13} className="text-emerald-700" /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={13} className="text-emerald-700" /> {post.author}
                    </span>
                    <span className="flex items-center gap-1 ml-auto text-stone-400">
                      <Clock size={12} /> {estimateReadTime(post.content)}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-stone-900 mb-2 group-hover:text-emerald-700 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-stone-600 text-sm mb-5 flex-1 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 group-hover:text-emerald-800">
                      Read Article <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Magazine Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-950/65 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActivePost(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-3xl border border-stone-200 max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-56 sm:h-68 bg-stone-100">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />

                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleSavePost(activePost.id, activePost.title)}
                    aria-label="Bookmark article"
                    className="bg-white/90 hover:bg-white text-stone-800 p-2 rounded-full shadow-md"
                  >
                    <Bookmark
                      size={17}
                      className={
                        savedIds.includes(activePost.id)
                          ? 'text-emerald-700 fill-emerald-700'
                          : 'text-stone-700'
                      }
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare(activePost)}
                    aria-label="Share article link"
                    className="bg-white/90 hover:bg-white text-stone-800 p-2 rounded-full shadow-md"
                  >
                    <Share2 size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePost(null)}
                    aria-label="Close article"
                    className="bg-white/90 hover:bg-white text-stone-800 p-2 rounded-full shadow-md"
                  >
                    <X size={17} />
                  </button>
                </div>

                <div className="absolute bottom-4 left-6 right-6 flex items-center gap-2.5">
                  <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {activePost.category}
                  </span>
                  <span className="bg-stone-950/75 text-stone-100 px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1">
                    <Clock size={12} /> {estimateReadTime(activePost.content)}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 mb-3">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-emerald-700" /> {activePost.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <User size={14} className="text-emerald-700" /> {activePost.author}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-3 leading-tight">
                  {activePost.title}
                </h2>
                <p className="text-stone-600 text-sm sm:text-base pb-6 mb-6 border-b border-stone-100">
                  {activePost.excerpt}
                </p>

                <div className="prose prose-stone max-w-none text-stone-700 leading-relaxed">
                  <ReactMarkdown>{activePost.content}</ReactMarkdown>
                </div>

                {/* Contextual Store CTA */}
                <div className="mt-8 p-5 rounded-2xl bg-emerald-50 border border-emerald-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      Fresh From Our Pune Farm
                    </p>
                    <p className="text-sm font-semibold text-stone-900 mt-0.5">
                      Ready to try this at home with today&apos;s harvest?
                    </p>
                  </div>
                  <Link
                    to={activePost.category === 'Farming' ? '/grow-guide' : '/products'}
                    onClick={() => setActivePost(null)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold flex-shrink-0 transition-colors"
                  >
                    {activePost.category === 'Farming' ? 'Open Grow Guide' : 'Shop Fresh Produce'}
                    <ArrowRight size={14} />
                  </Link>
                </div>

                {/* Previous / Next Article Navigation */}
                {(prevPost || nextPost) && (
                  <div className="mt-6 pt-5 border-t border-stone-100 flex items-center justify-between gap-4">
                    {prevPost ? (
                      <button
                        type="button"
                        onClick={() => setActivePost(prevPost)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-emerald-700 text-left max-w-[45%]"
                      >
                        <ChevronLeft size={15} className="flex-shrink-0" />
                        <span className="truncate">{prevPost.title}</span>
                      </button>
                    ) : (
                      <span />
                    )}

                    {nextPost && (
                      <button
                        type="button"
                        onClick={() => setActivePost(nextPost)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-emerald-700 text-right max-w-[45%] ml-auto"
                      >
                        <span className="truncate">{nextPost.title}</span>
                        <ChevronRight size={15} className="flex-shrink-0" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

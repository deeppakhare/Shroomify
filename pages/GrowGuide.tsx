import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  Droplets,
  Sun,
  Wind,
  Thermometer,
  CheckCircle,
  Sparkles,
  ShoppingBag,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { useShop } from '../context/ShopContext';
import { askGrowCoach } from '../services/geminiService';
import { usePageMeta } from '../utils/seo';

interface GrowPhase {
  id: string;
  dayRange: string;
  title: string;
  summary: string;
  mistFrequency: string;
  humidity: string;
  steps: string[];
  proTip: string;
}

const GROW_PHASES: GrowPhase[] = [
  {
    id: 'unbox',
    dayRange: 'Day 1',
    title: 'Unbox & Score the Bag',
    summary: 'Open your colonized wheat-straw block and trigger fresh-air fruiting.',
    mistFrequency: '2 sprays immediately after cutting',
    humidity: '75–85%',
    steps: [
      'Remove the substrate block from the outer cardboard sleeve, keeping the clear inner bag intact.',
      'Use a clean knife or scissors to cut a 2-inch "X" slit on the front face of the plastic.',
      'Place the kit in a cool kitchen counter or shaded balcony away from harsh direct sun.',
    ],
    proTip: 'Never remove the entire plastic bag—it locks moisture inside the block while pins form at the X-cut.',
  },
  {
    id: 'mist',
    dayRange: 'Days 2–6',
    title: 'Daily Misting & Humidity',
    summary: 'Keep the cut surface lightly hydrated while mycelium prepares to pin.',
    mistFrequency: '3 times daily (Morning, Afternoon, Night)',
    humidity: '80–90%',
    steps: [
      'Using the included spray bottle, mist 3–4 fine sprays directly over the X-cut slit.',
      'Avoid pooling water inside the bag; a light dew on the straw is ideal.',
      'If your room is dry or air-conditioned, drape the perforated humidity tent loosely over the kit.',
    ],
    proTip: 'In warm Pune afternoons, an extra light mist around 4 PM helps prevent the cut from drying out.',
  },
  {
    id: 'pinning',
    dayRange: 'Days 7–10',
    title: 'Pinheads Appear & Cluster',
    summary: 'Tiny grey coral-like pinheads emerge and double in size every 24 hours.',
    mistFrequency: '3–4 times daily around the cluster',
    humidity: '85%',
    steps: [
      'Watch for small grey-white nodules forming right behind the X-cut flaps.',
      'Mist the surrounding air and plastic rather than blasting tiny pinheads directly with a strong jet.',
      'Ensure gentle ambient airflow so caps develop wide, meaty shelves instead of long stems.',
    ],
    proTip: 'Good indirect light (bright enough to read a book) gives oyster caps their rich smoky-grey color.',
  },
  {
    id: 'harvest',
    dayRange: 'Days 11–14',
    title: 'Harvest & Reset for Flush 2',
    summary: 'Twist-pull your fresh cluster and rest the block for a second harvest.',
    mistFrequency: 'Pause misting for 5 days, then resume',
    humidity: '75–85%',
    steps: [
      'Harvest when caps are 2–3 inches wide and edges just begin to flatten (before releasing white spores).',
      'Grasp the base of the entire cluster and gently twist and pull it free in one motion.',
      'Let the block rest for 5 days, tape the old slit, cut a fresh X on the opposite side, and mist again for Flush 2.',
    ],
    proTip: 'One DIY Grow Kit typically yields 2–3 flushes totaling 450g–650g of fresh organic mushrooms.',
  },
];

const READINESS_CHECKS = [
  { id: 'light', label: 'Indirect natural or room light (no direct afternoon sun)', icon: Sun },
  { id: 'temp', label: 'Cool spot between 20°C and 26°C', icon: Thermometer },
  { id: 'air', label: 'Good airflow, away from direct AC or ceiling fan blast', icon: Wind },
  { id: 'spray', label: 'Clean water spray bottle ready for 3× daily misting', icon: Droplets },
];

export const GrowGuide: React.FC = () => {
  usePageMeta({
    title: 'DIY Grow Kit Guide',
    description:
      'Follow the 14-day DIY mushroom grow kit timeline, home-spot readiness checklist, troubleshooting FAQs and AI grow coach.',
  });
  const { products, addToCart } = useShop();
  const [activePhaseId, setActivePhaseId] = useState<string>(GROW_PHASES[0].id);
  const [checkedIds, setCheckedIds] = useState<string[]>(['light', 'spray']);
  const [coachQuestion, setCoachQuestion] = useState('');
  const [coachReply, setCoachReply] = useState<string | null>(null);
  const [coachSource, setCoachSource] = useState<'gemini' | 'curated' | null>(null);
  const [askingCoach, setAskingCoach] = useState(false);

  const handleAskCoach = async (questionText: string) => {
    const q = questionText.trim();
    if (!q) return;
    setAskingCoach(true);
    setCoachQuestion(q);
    const res = await askGrowCoach(q);
    setCoachReply(res.text);
    setCoachSource(res.source);
    setAskingCoach(false);
  };

  const growKit = products.find((p) => p.id === '3');
  const activePhase = GROW_PHASES.find((p) => p.id === activePhaseId) || GROW_PHASES[0];

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const readinessPercent = Math.round((checkedIds.length / READINESS_CHECKS.length) * 100);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 text-white p-8 sm:p-12 mb-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-lg">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="h-3.5 w-3.5" /> 14-Day Cultivation Guide
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Grow Fresh Oyster Mushrooms on Your Counter
          </h1>
          <p className="mt-4 text-stone-200 text-base sm:text-lg leading-relaxed">
            Follow our step-by-step indoor fruiting timeline to harvest crisp, organic mushroom clusters in under two weeks.
          </p>
        </div>

        {growKit && (
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 w-full lg:w-80 flex-shrink-0">
            <div className="flex items-center gap-3.5 mb-4">
              <img
                src={growKit.image}
                alt={growKit.name}
                className="w-16 h-16 rounded-xl object-cover border border-white/20"
              />
              <div>
                <p className="text-xs text-emerald-300 font-semibold uppercase">Starter Kit</p>
                <h3 className="font-bold text-white text-sm">{growKit.name}</h3>
                <p className="text-lg font-bold text-emerald-300">₹{growKit.price}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => addToCart(growKit)}
                disabled={growKit.stock === 0}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-stone-950 text-xs font-bold transition-colors disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4" /> Add Kit
              </button>
              <Link
                to={`/product/${growKit.id}`}
                className="px-3.5 py-2.5 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
              >
                Details
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Interactive 4-Stage Timeline */}
      <section className="mb-14">
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Step-by-Step Timeline
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            Your 14-Day Harvest Journey
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {GROW_PHASES.map((phase, idx) => {
            const active = phase.id === activePhaseId;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setActivePhaseId(phase.id)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  active
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-md'
                    : 'bg-white text-stone-800 border-stone-200 hover:border-emerald-300'
                }`}
              >
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider ${
                    active ? 'text-emerald-200' : 'text-emerald-700'
                  }`}
                >
                  Stage {idx + 1} • {phase.dayRange}
                </span>
                <h3 className="font-bold text-sm sm:text-base mt-1">{phase.title}</h3>
              </button>
            );
          })}
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold mb-3">
              {activePhase.dayRange}
            </span>
            <h3 className="text-2xl font-bold text-stone-900 mb-2">{activePhase.title}</h3>
            <p className="text-stone-600 mb-6">{activePhase.summary}</p>

            <ol className="space-y-3.5">
              {activePhase.steps.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span className="text-sm sm:text-base text-stone-700 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                Misting Cadence
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1">{activePhase.mistFrequency}</p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                Target Humidity
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1">{activePhase.humidity}</p>
            </div>
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200/80">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                <Leaf className="h-3.5 w-3.5" /> Grower Pro Tip
              </p>
              <p className="text-sm text-amber-950 mt-1.5 leading-relaxed">{activePhase.proTip}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Readiness Checker + Troubleshooting */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-xl font-bold text-stone-900">Home Spot Readiness Check</h2>
              <p className="text-xs text-stone-500 mt-1">Verify your indoor spot before cutting the bag.</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm font-bold">
              {readinessPercent}%
            </span>
          </div>

          <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden mb-6">
            <div
              className="h-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${readinessPercent}%` }}
            />
          </div>

          <div className="space-y-3">
            {READINESS_CHECKS.map(({ id, label, icon: Icon }) => {
              const checked = checkedIds.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleCheck(id)}
                  className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                    checked
                      ? 'bg-emerald-50/70 border-emerald-300 text-stone-900'
                      : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <Icon className={`h-4 w-4 flex-shrink-0 ${checked ? 'text-emerald-700' : 'text-stone-400'}`} />
                    {label}
                  </span>
                  <CheckCircle
                    className={`h-5 w-5 flex-shrink-0 ${
                      checked ? 'text-emerald-600' : 'text-stone-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-xs text-stone-600">
            {readinessPercent === 100
              ? 'Your kitchen spot is ideal—expect healthy pinheads within 7–10 days!'
              : 'Check all four boxes for fastest pinning and plump, crisp oyster clusters.'}
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-stone-900 mb-2">Troubleshooting FAQs</h2>
          <p className="text-xs text-stone-500 mb-5">Quick fixes for common home-growing questions.</p>

          <div className="space-y-3">
            {[
              {
                q: 'Why do my mushrooms have long stems and tiny caps?',
                a: 'They need slightly more fresh air exchange and indirect light. Move the kit out of a closed cupboard onto an open shaded counter.',
              },
              {
                q: 'What is the white fuzzy coating on the substrate?',
                a: 'Healthy oyster mycelium! It looks cottony and smells pleasantly earthy before turning into compact pinheads.',
              },
              {
                q: 'My pinheads turned dry or slightly yellow at the edges.',
                a: 'Low indoor humidity or direct AC airflow. Mist 4 times daily and drape the perforated humidity tent loosely over the block.',
              },
              {
                q: 'How do I get a second flush after harvesting?',
                a: 'Rest the block without misting for 5 days, seal the first slit with tape, cut a fresh X on the opposite side, and resume misting.',
              },
            ].map((item, idx) => (
              <details
                key={idx}
                className="border border-stone-200 rounded-xl p-4 cursor-pointer group bg-stone-50/50"
              >
                <summary className="flex justify-between items-center font-semibold text-stone-900 text-sm list-none">
                  <span>{item.q}</span>
                  <ChevronDown className="h-4 w-4 text-stone-500 group-open:rotate-180 transition-transform flex-shrink-0 ml-2" />
                </summary>
                <p className="mt-3 pt-3 border-t border-stone-200/70 text-stone-600 text-sm leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>

          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Explore Fresh Mushrooms &amp; Kits <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Interactive Ask Grow AI Coach */}
      <section className="mt-10 bg-gradient-to-br from-emerald-50 via-white to-amber-50/70 border border-emerald-200 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" /> Interactive Support
            </span>
            <h2 className="text-2xl font-bold text-stone-900 mt-1">Ask Shroomify Grow AI</h2>
          </div>
          {coachSource && (
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white border border-emerald-200 text-emerald-800">
              {coachSource === 'gemini' ? 'Powered by Gemini AI' : 'Farm Coach Knowledge Base'}
            </span>
          )}
        </div>

        <p className="text-sm text-stone-600 mb-4">
          Noticing unusual growth, dry edges, or wondering when to start Flush 2? Ask a question below.
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {[
            'White fuzz on substrate — is it safe?',
            'Cap edges look dry or slightly yellow',
            'How do I start Flush 2?',
            'Long stems with small caps',
          ].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleAskCoach(preset)}
              className="px-3 py-1.5 rounded-full bg-white border border-stone-200 hover:border-emerald-500 text-xs font-medium text-stone-700 hover:text-emerald-800 transition-colors"
            >
              {preset}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAskCoach(coachQuestion);
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            value={coachQuestion}
            onChange={(e) => setCoachQuestion(e.target.value)}
            placeholder="Describe what you see on your grow block..."
            className="flex-1 px-4 py-2.5 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
          />
          <button
            type="submit"
            disabled={askingCoach || !coachQuestion.trim()}
            className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold disabled:opacity-50 transition-colors"
          >
            {askingCoach ? 'Checking...' : 'Ask Coach'}
          </button>
        </form>

        {coachReply && (
          <div className="mt-5 p-5 bg-white rounded-2xl border border-stone-200 prose prose-sm prose-stone max-w-none">
            <ReactMarkdown>{coachReply}</ReactMarkdown>
          </div>
        )}
      </section>
    </motion.div>
  );
};

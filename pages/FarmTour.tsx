import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf,
  Droplets,
  Recycle,
  Thermometer,
  Wind,
  Truck,
  Calendar,
  MapPin,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useShop } from '../context/ShopContext';

const FARM_STAGES = [
  {
    id: 'substrate',
    step: '01',
    title: 'Upcycled Agricultural Substrate',
    subtitle: 'Wheat straw & cotton hulls sourced from Maharashtra farms',
    description:
      'Instead of burning crop residue, we shred and hydrate local wheat straw and cotton waste into a nutrient-rich base for oyster mycelium.',
    metrics: ['100% Soil-Free', 'Zero Synthetic Fertilizers', 'Upcycled Farm Residue'],
    icon: Recycle,
  },
  {
    id: 'spawning',
    step: '02',
    title: 'Steam Sterilization & Spawning',
    subtitle: 'Clean-room inoculation without chemical fungicides',
    description:
      'Substrate bags are steam-pasteurized to eliminate competing molds naturally, then inoculated with pure grey oyster mushroom culture in HEPA-filtered rooms.',
    metrics: ['Steam Pasteurized', 'HEPA Clean Room', '14-Day Incubation'],
    icon: ShieldCheck,
  },
  {
    id: 'fruiting',
    step: '03',
    title: 'Climate-Controlled Vertical Racks',
    subtitle: 'Precision misting, airflow & 22°C temperature control',
    description:
      'Vertical multi-tier racks maximize yield per square foot while ultrasonic foggers maintain 85% humidity and gentle fresh-air circulation mimics monsoon forest conditions.',
    metrics: ['22°C Controlled', '85% Humidity', '90% Less Water'],
    icon: Thermometer,
  },
  {
    id: 'harvest',
    step: '04',
    title: '5 AM Harvest & Circular Compost',
    subtitle: 'Morning dispatch across Pune + zero-waste spent blocks',
    description:
      'Clusters are hand-picked at 5 AM and packed in breathable paper bags for morning delivery. Spent mushroom substrate is donated to local Pune farmers as rich organic compost.',
    metrics: ['5 AM Dawn Pick', 'Plastic-Light Packing', 'Zero-Waste Compost'],
    icon: Truck,
  },
];

export const FarmTour: React.FC = () => {
  const { showToast } = useShop();
  const [activeStageId, setActiveStageId] = useState<string>(FARM_STAGES[0].id);
  const [visitBooked, setVisitBooked] = useState(false);
  const [visitForm, setVisitForm] = useState({
    name: '',
    email: '',
    date: '',
    guests: '2',
  });

  const activeStage = FARM_STAGES.find((s) => s.id === activeStageId) || FARM_STAGES[0];
  const StageIcon = activeStage.icon;

  const handleBookVisit = (e: React.FormEvent) => {
    e.preventDefault();
    setVisitBooked(true);
    showToast('Farm tour request received! Confirmation sent to your email.', 'success');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-4">
            <MapPin className="h-3.5 w-3.5" /> Hinjewadi Phase 3 • Pune
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight">
            Inside Our Vertical Oyster Mushroom Farm
          </h1>
          <p className="mt-4 text-stone-600 text-base sm:text-lg leading-relaxed">
            Explore how Shroomify turns agricultural straw into nutrient-dense superfoods using clean indoor climate control, minimal water, and zero pesticides.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
            >
              Shop Today&apos;s Harvest <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/grow-guide"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-stone-300 hover:border-emerald-600 text-stone-800 text-sm font-semibold transition-colors"
            >
              Try DIY Grow Guide
            </Link>
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden border border-stone-200 shadow-lg aspect-[4/3] bg-stone-100">
          <img
            src="https://images.unsplash.com/photo-1626202377852-c6cb9269550c?auto=format&fit=crop&q=80&w=1000"
            alt="Vertical mushroom cultivation racks"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4 bg-stone-950/80 backdrop-blur-md text-white p-4 rounded-2xl border border-white/15 flex items-center justify-between">
            <div>
              <p className="text-xs text-emerald-300 font-semibold uppercase">Controlled Climate</p>
              <p className="text-sm font-bold">22°C • 85% RH • HEPA Filtered Air</p>
            </div>
            <Wind className="h-6 w-6 text-emerald-300 flex-shrink-0" />
          </div>
        </div>
      </div>

      {/* Interactive 4-Stage Pipeline */}
      <section className="mb-16">
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Cultivation Pipeline
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            From Crop Residue to Morning Kitchens
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {FARM_STAGES.map((stage) => {
            const active = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageId(stage.id)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  active
                    ? 'bg-stone-900 text-white border-stone-900 shadow-md'
                    : 'bg-white text-stone-800 border-stone-200 hover:border-emerald-300'
                }`}
              >
                <span
                  className={`text-xs font-bold ${
                    active ? 'text-emerald-400' : 'text-emerald-700'
                  }`}
                >
                  STAGE {stage.step}
                </span>
                <h3 className="font-bold text-sm sm:text-base mt-1">{stage.title}</h3>
              </button>
            );
          })}
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
              <StageIcon className="h-4 w-4" /> Stage {activeStage.step}
            </div>
            <h3 className="text-2xl font-bold text-stone-900">{activeStage.title}</h3>
            <p className="text-sm font-medium text-emerald-800 mt-1">{activeStage.subtitle}</p>
            <p className="text-stone-600 mt-4 leading-relaxed">{activeStage.description}</p>
          </div>

          <div className="flex flex-wrap lg:flex-col gap-2.5 w-full lg:w-64 flex-shrink-0">
            {activeStage.metrics.map((metric) => (
              <div
                key={metric}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-100 text-sm font-semibold text-emerald-950"
              >
                <CheckCircle className="h-4 w-4 text-emerald-700 flex-shrink-0" />
                {metric}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Impact + Visit Booking */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: Droplets,
              stat: '90% Less Water',
              title: 'Closed-Loop Hydration',
              desc: 'Precision misting uses a fraction of the water required by open-field vegetables.',
            },
            {
              icon: Recycle,
              stat: '2.4 Tons / Yr',
              title: 'Upcycled Crop Straw',
              desc: 'Diverts wheat and cotton residue from open burning into clean mushroom substrate.',
            },
            {
              icon: Leaf,
              stat: '0 Chemicals',
              title: 'Pesticide-Free Harvest',
              desc: 'Physical clean-room barriers replace chemical sprays and synthetic preservatives.',
            },
            {
              icon: Truck,
              stat: '< 15 km Avg',
              title: 'Hyperlocal Pune Miles',
              desc: 'Same-day local dispatch cuts cold-chain emissions and preserves peak freshness.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                <card.icon className="h-5 w-5" />
              </div>
              <p className="text-xl font-bold text-stone-900">{card.stat}</p>
              <h3 className="text-sm font-bold text-emerald-800 mt-0.5">{card.title}</h3>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* Book a Weekend Farm Tour */}
        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 sm:p-7 shadow-xs">
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-1">
            <Calendar className="h-4 w-4" /> Saturday &amp; Sunday Walks
          </div>
          <h2 className="text-2xl font-bold text-stone-900 mb-2">Book a Farm Visit</h2>
          <p className="text-sm text-stone-600 mb-5">
            Tour our fruiting chambers in Hinjewadi Phase 3 and taste fresh pan-seared oyster mushrooms.
          </p>

          {visitBooked ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
              <CheckCircle className="h-8 w-8 text-emerald-700 mx-auto mb-2" />
              <h3 className="font-bold text-stone-900">Tour Slot Requested</h3>
              <p className="text-xs text-stone-600 mt-1 mb-4">
                We&apos;ve reserved {visitForm.guests} spot(s) for {visitForm.date || 'this weekend'} and will email {visitForm.email}.
              </p>
              <button
                type="button"
                onClick={() => setVisitBooked(false)}
                className="text-xs font-semibold text-emerald-800 underline"
              >
                Book another visit
              </button>
            </div>
          ) : (
            <form onSubmit={handleBookVisit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={visitForm.name}
                  onChange={(e) => setVisitForm({ ...visitForm, name: e.target.value })}
                  placeholder="Rohan Kulkarni"
                  className="w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={visitForm.email}
                  onChange={(e) => setVisitForm({ ...visitForm, email: e.target.value })}
                  placeholder="rohan@example.com"
                  className="w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={visitForm.date}
                    onChange={(e) => setVisitForm({ ...visitForm, date: e.target.value })}
                    className="w-full border border-stone-300 rounded-xl p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Guests</label>
                  <select
                    value={visitForm.guests}
                    onChange={(e) => setVisitForm({ ...visitForm, guests: e.target.value })}
                    className="w-full border border-stone-300 rounded-xl p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="6">Group (6+)</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
              >
                Request Weekend Tour
              </button>
            </form>
          )}
        </div>
      </div>
    </motion.div>
  );
};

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
  Sparkles,
  Clock,
  ChevronLeft,
  ChevronRight,
  Users,
  Award,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useShop } from '../context/ShopContext';
import { usePageMeta } from '../utils/seo';

interface FarmStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  climateBadge: string;
  image: string;
  metrics: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const FARM_STAGES: FarmStage[] = [
  {
    id: 'substrate',
    step: '01',
    title: 'Upcycled Agricultural Substrate',
    subtitle: 'Wheat straw & cotton hulls sourced from Maharashtra farms',
    description:
      'Instead of burning crop residue, we shred and hydrate local wheat straw and cotton waste into a clean, nutrient-rich base for oyster mycelium.',
    climateBadge: 'Hydration Prep • Soil-Free',
    image:
      'https://images.unsplash.com/photo-1632297746476-857c154379a5?auto=format&fit=crop&q=80&w=900',
    metrics: ['100% Soil-Free', 'Zero Synthetic Fertilizers', 'Upcycled Farm Residue'],
    icon: Recycle,
  },
  {
    id: 'spawning',
    step: '02',
    title: 'Steam Sterilization & Spawning',
    subtitle: 'Clean-room inoculation without chemical fungicides',
    description:
      'Substrate bags are steam-pasteurized to eliminate competing molds naturally, then inoculated with pure grey, pink, and golden oyster cultures inside HEPA-filtered rooms.',
    climateBadge: 'HEPA Clean Room • 24°C',
    image:
      'https://images.unsplash.com/photo-1629206670838-89bd2416b9b1?auto=format&fit=crop&q=80&w=900',
    metrics: ['Steam Pasteurized', 'HEPA Clean Room', '14-Day Incubation'],
    icon: ShieldCheck,
  },
  {
    id: 'fruiting',
    step: '03',
    title: 'Climate-Controlled Vertical Racks',
    subtitle: 'Precision misting, airflow & 22°C temperature control',
    description:
      'Vertical multi-tier racks maximize yield per square foot while ultrasonic foggers maintain 85% humidity and gentle fresh-air circulation mimics cool Sahyadri monsoon mist.',
    climateBadge: 'Fruiting Chamber • 22°C • 85% RH',
    image:
      'https://images.unsplash.com/photo-1626202377852-c6cb9269550c?auto=format&fit=crop&q=80&w=900',
    metrics: ['22°C Controlled', '85% Humidity', '90% Less Water'],
    icon: Thermometer,
  },
  {
    id: 'harvest',
    step: '04',
    title: '5 AM Harvest & Circular Compost',
    subtitle: 'Morning dispatch across Pune + zero-waste spent blocks',
    description:
      'Clusters are hand-picked at 5 AM and packed in breathable paper bags for morning Pune delivery. Spent mushroom substrate is donated to local farmers as organic garden compost.',
    climateBadge: 'Dawn Pick • 5:00 AM Dispatch',
    image:
      'https://images.unsplash.com/photo-1595503487376-b5b6070632a9?auto=format&fit=crop&q=80&w=900',
    metrics: ['5 AM Dawn Pick', 'Plastic-Light Packing', 'Zero-Waste Compost'],
    icon: Truck,
  },
];

const TOUR_SLOTS = ['Sat • 9:00 AM', 'Sat • 4:30 PM', 'Sun • 9:00 AM', 'Sun • 4:30 PM'];

export const FarmTour: React.FC = () => {
  usePageMeta({
    title: 'Virtual Farm Tour',
    description:
      'Step inside our Hinjewadi, Pune vertical farm — substrate prep, climate-controlled fruiting rooms, dawn harvest and sustainable packaging. Book a weekend visit.',
  });
  const { showToast } = useShop();
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [visitBooked, setVisitBooked] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [visitForm, setVisitForm] = useState({
    name: '',
    email: '',
    date: '',
    slot: TOUR_SLOTS[0],
    guests: '2',
    interest: 'Home Growing & Tasting',
  });

  const activeStage = FARM_STAGES[activeStageIndex];
  const StageIcon = activeStage.icon;

  const handleBookVisit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `SHRM-${Date.now().toString().slice(-4)}`;
    setBookingRef(ref);
    setVisitBooked(true);
    showToast(`Tour pass ${ref} requested! Confirmation sent to ${visitForm.email}.`, 'success');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-5">
            <MapPin className="h-3.5 w-3.5" /> Hinjewadi Phase 3 • Pune
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-[1.1]">
            Inside Our Vertical Oyster Mushroom Farm
          </h1>
          <p className="mt-4 text-stone-600 text-base sm:text-lg leading-relaxed">
            Walk through how Shroomify turns upcycled wheat straw into crisp, pesticide-free superfoods using clean climate-controlled chambers and hyperlocal 5 AM harvests.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold shadow-xs transition-colors"
            >
              Shop Today&apos;s Harvest <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() =>
                document.getElementById('book-visit')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-stone-300 hover:border-emerald-600 text-stone-800 text-sm font-semibold transition-colors"
            >
              <Calendar className="h-4 w-4 text-emerald-700" /> Book Weekend Walk
            </button>
          </div>

          {/* Quick Farm Telemetry Strip */}
          <div className="mt-9 pt-7 border-t border-stone-200 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Daily Harvest', value: '5:00 AM' },
              { label: 'Grow Chambers', value: '4 Zones' },
              { label: 'Target Humidity', value: '85% RH' },
              { label: 'Pesticides Used', value: 'Zero' },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-xl font-bold text-stone-900">{item.value}</p>
                <p className="text-xs text-stone-500 mt-0.5">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-stone-200 shadow-xl aspect-[4/3] bg-stone-900">
          <img
            src="https://images.unsplash.com/photo-1626202377852-c6cb9269550c?auto=format&fit=crop&q=80&w=1000"
            alt="Vertical mushroom cultivation racks"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-stone-950/20" />

          <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-950/75 backdrop-blur-md border border-white/15 text-xs font-semibold text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Chamber B • Optimal Fruiting Conditions
          </div>

          <div className="absolute bottom-4 left-4 right-4 bg-stone-950/85 backdrop-blur-md text-white p-4 rounded-2xl border border-white/15 grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-stone-400">Temp</p>
              <p className="text-sm sm:text-base font-bold text-emerald-300 mt-0.5">22.4°C</p>
            </div>
            <div className="border-x border-white/10">
              <p className="text-[11px] uppercase tracking-wider text-stone-400">Humidity</p>
              <p className="text-sm sm:text-base font-bold text-emerald-300 mt-0.5">85% RH</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-stone-400">Airflow</p>
              <p className="text-sm sm:text-base font-bold text-emerald-300 mt-0.5 inline-flex items-center gap-1 justify-center">
                <Wind className="h-3.5 w-3.5" /> 6× / hr
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4-Stage Virtual Walkthrough */}
      <section className="mb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-700">
              <Sparkles className="h-3.5 w-3.5" /> Interactive Walkthrough
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              From Crop Residue to Morning Kitchens
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveStageIndex((i) => Math.max(0, i - 1))}
              disabled={activeStageIndex === 0}
              aria-label="Previous farm stage"
              className="p-2 rounded-xl border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 disabled:opacity-40 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-xs font-semibold text-stone-600 px-2">
              Stage {activeStageIndex + 1} of {FARM_STAGES.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveStageIndex((i) => Math.min(FARM_STAGES.length - 1, i + 1))}
              disabled={activeStageIndex === FARM_STAGES.length - 1}
              aria-label="Next farm stage"
              className="p-2 rounded-xl border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 disabled:opacity-40 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Stage Selector Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {FARM_STAGES.map((stage, idx) => {
            const active = idx === activeStageIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageIndex(idx)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  active
                    ? 'bg-emerald-900 text-white border-emerald-900 shadow-md'
                    : 'bg-white text-stone-800 border-stone-200 hover:border-emerald-300'
                }`}
              >
                <span
                  className={`text-[11px] font-bold tracking-wider uppercase ${
                    active ? 'text-emerald-300' : 'text-emerald-700'
                  }`}
                >
                  Stage {stage.step}
                </span>
                <h3 className="font-bold text-sm sm:text-base mt-1">{stage.title}</h3>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto bg-stone-100">
              <img
                src={activeStage.image}
                alt={activeStage.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-stone-950/80 backdrop-blur-xs text-emerald-300 text-xs font-semibold">
                {activeStage.climateBadge}
              </span>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
                  <StageIcon className="h-4 w-4" /> Stage {activeStage.step}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-stone-900">
                  {activeStage.title}
                </h3>
                <p className="text-sm font-semibold text-emerald-800 mt-1">
                  {activeStage.subtitle}
                </p>
                <p className="text-stone-600 mt-4 leading-relaxed text-sm sm:text-base">
                  {activeStage.description}
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {activeStage.metrics.map((metric) => (
                  <div
                    key={metric}
                    className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-xs sm:text-sm font-semibold text-emerald-950"
                  >
                    <CheckCircle className="h-4 w-4 text-emerald-700 flex-shrink-0" />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Tour Experience Highlights */}
      <section className="mb-16 rounded-3xl bg-stone-900 text-white p-7 sm:p-10">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            In-Person Experience
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold mt-1">
            What Happens During a 45-Minute Farm Walk
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Clock,
              step: '01',
              title: 'Substrate & Clean Lab',
              desc: 'See how wheat straw is steam-sterilized and spawned without chemicals.',
            },
            {
              icon: Thermometer,
              step: '02',
              title: 'Fruiting Chambers',
              desc: 'Step inside our mist-cooled racks of grey, pink, and golden oyster clusters.',
            },
            {
              icon: Award,
              step: '03',
              title: 'Fresh Tasting Bar',
              desc: 'Sample garlic-butter seared oyster mushrooms fresh off the rack.',
            },
            {
              icon: Leaf,
              step: '04',
              title: 'DIY Grower Q&A',
              desc: 'Pick up home-cultivation tips or grab a starter grow kit to take home.',
            },
          ].map((stop) => (
            <div
              key={stop.title}
              className="p-5 rounded-2xl bg-white/5 border border-white/10"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                  <stop.icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold text-stone-400">{stop.step}</span>
              </div>
              <h3 className="font-bold text-base text-white">{stop.title}</h3>
              <p className="text-xs text-stone-300 mt-1.5 leading-relaxed">{stop.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sustainability Impact + Weekend Visit Booking */}
      <div id="book-visit" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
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
              className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs hover:border-emerald-300 transition-colors"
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
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Farm Pass Confirmed
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white border border-emerald-200 text-xs font-mono font-bold text-emerald-900">
                  {bookingRef}
                </span>
              </div>
              <div className="bg-white rounded-xl p-4 border border-emerald-100 space-y-1.5 text-xs text-stone-700">
                <p>
                  <span className="font-semibold text-stone-900">Guest:</span> {visitForm.name} (
                  {visitForm.guests} guest{visitForm.guests === '1' ? '' : 's'})
                </p>
                <p>
                  <span className="font-semibold text-stone-900">Date &amp; Slot:</span>{' '}
                  {visitForm.date} • {visitForm.slot}
                </p>
                <p>
                  <span className="font-semibold text-stone-900">Focus:</span> {visitForm.interest}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVisitBooked(false)}
                className="w-full py-2.5 rounded-xl border border-emerald-300 bg-white text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
              >
                Book Another Visit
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

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">
                  Weekend Time Slot
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {TOUR_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setVisitForm({ ...visitForm, slot })}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                        visitForm.slot === slot
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-emerald-400'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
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
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-emerald-700" /> Guests
                    </span>
                  </label>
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

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Tour Interest
                </label>
                <select
                  value={visitForm.interest}
                  onChange={(e) => setVisitForm({ ...visitForm, interest: e.target.value })}
                  className="w-full border border-stone-300 rounded-xl p-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-600"
                >
                  <option>Home Growing &amp; Tasting</option>
                  <option>Nutrition &amp; Culinary</option>
                  <option>B2B / Restaurant Supply</option>
                </select>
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

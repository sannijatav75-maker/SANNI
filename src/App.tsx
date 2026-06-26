import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Clock,
  Heart,
  Sparkles,
  ShieldCheck,
  Users,
  Flame,
  MapPin,
  Phone,
  ArrowRight,
  ExternalLink,
  MessageSquare,
  Star,
  Check,
  Plus,
  Minus,
  ChevronDown,
  Coffee,
  Compass,
  X,
  AlertTriangle,
  Utensils,
  Navigation,
  ThumbsUp,
  Award
} from 'lucide-react';

import {
  MENU_ITEMS,
  FEATURES,
  COMPARISON_CARDS,
  TESTIMONIALS,
  GALLERY_ITEMS,
  FAQS,
  MenuItem,
  Feature
} from './data';

export default function App() {
  // State management
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeFaq, setActiveFaq] = useState<string | null>('q1');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [spicePreference, setSpicePreference] = useState<'mild' | 'medium' | 'rajasthani'>('medium');
  const [startCity, setStartCity] = useState<string>('jaipur');
  const [reviewName, setReviewName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [localReviews, setLocalReviews] = useState<any[]>([]);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Filter menu items by category
  const filteredMenuItems = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  // Highway driving directions/times estimator to Sahajpur (FQXV+9RW)
  const travelTimeDetails = useMemo(() => {
    switch (startCity) {
      case 'jaipur':
        return { distance: 'approx. 60 km', duration: '1 Hour 10 Min', route: 'NH 48 (Jaipur-Ajmer Expressway)', toll: '1 Toll Plaza' };
      case 'ajmer':
        return { distance: 'approx. 75 km', duration: '1 Hour 25 Min', route: 'NH 48 (Ajmer-Jaipur Expressway)', toll: '1 Toll Plaza' };
      case 'kishangarh':
        return { distance: 'approx. 48 km', duration: '50 Minutes', route: 'NH 48 Highway Straight', toll: 'No Toll directly' };
      case 'delhi':
        return { distance: 'approx. 320 km', duration: '5 Hour 45 Min', route: 'NH 48 (via Jaipur Bypass)', toll: '4 Toll Plazas' };
      default:
        return { distance: '--', duration: '--', route: '--', toll: '--' };
    }
  }, [startCity]);

  // Custom icon map for features
  const getFeatureIcon = (name: string) => {
    switch (name) {
      case 'Clock': return <Clock className="w-6 h-6 text-amber-600" />;
      case 'CheckCircle': return <Check className="w-6 h-6 text-amber-600" />;
      case 'Users': return <Users className="w-6 h-6 text-amber-600" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-amber-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-amber-600" />;
      case 'Zap': return <ZapIcon className="w-6 h-6 text-amber-600" />;
      case 'Flame': return <Flame className="w-6 h-6 text-amber-600" />;
      case 'MapPin': return <MapPin className="w-6 h-6 text-amber-600" />;
      case 'Heart': return <Heart className="w-6 h-6 text-amber-600" />;
      default: return <Sparkles className="w-6 h-6 text-amber-600" />;
    }
  };

  // Safe wrapper for custom icons
  function ZapIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    );
  }

  // Handle local test review submission
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) return;

    const newReview = {
      id: `local-${Date.now()}`,
      name: reviewName,
      role: 'Verified Highway Commuter',
      rating: reviewRating,
      text: reviewText,
      source: 'Highway Traveler',
      date: 'Just now'
    };

    setLocalReviews([newReview, ...localReviews]);
    setReviewName('');
    setReviewText('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 5000);
  };

  // Combine original static testimonials + dynamic user reviews
  const allReviews = useMemo(() => {
    return [...localReviews, ...TESTIMONIALS];
  }, [localReviews]);

  return (
    <div className="relative min-h-screen selection:bg-amber-600 selection:text-white bg-[#faf8f5] text-stone-800">
      
      {/* ELITE BRAND TOP BAR (Trust Indicators) */}
      <div className="bg-stone-900 text-stone-300 py-2.5 px-4 text-xs font-medium border-b border-amber-500/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-custom"></span>
              <span className="text-stone-100">Pure Vegetarian Purity (पवित्र भोजन)</span>
            </span>
            <span className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 mr-1" />
              <span>Google Rated 4.4 Stars (15+ Reviews)</span>
            </span>
            <span className="text-stone-400">Open 24 Hours • All 7 Days</span>
          </div>
          <div className="flex items-center space-x-6">
            <a href="tel:+917891014424" className="hover:text-amber-400 transition-colors flex items-center space-x-1">
              <Phone className="w-3 h-3 text-amber-500" />
              <span>Direct Hotline: +91 78910 14424</span>
            </a>
            <span className="text-stone-500">|</span>
            <span className="text-amber-500">Sahajpur, Rajasthan</span>
          </div>
        </div>
      </div>

      {/* HEADER SECTION */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
          {/* Brand Identity */}
          <a href="#home" className="flex flex-col select-none">
            <div className="flex items-baseline space-x-1.5">
              <span className="font-display text-lg md:text-xl lg:text-2xl font-bold tracking-tight text-stone-900">
                BANKEY BIHARI
              </span>
              <span className="font-serif text-sm md:text-base italic text-amber-700 font-medium">
                Shuddh Shakahari Hotel
              </span>
            </div>
            <div className="flex justify-between items-center -mt-0.5">
              <span className="text-sm font-extrabold text-amber-700 tracking-wide">
                बांके बिहारी शुद्ध शाकाहारी होटल
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex space-x-6 xl:space-x-8 text-sm font-medium text-stone-600">
            <a href="#home" className="hover:text-amber-700 transition-colors">Home</a>
            <a href="#story" className="hover:text-amber-700 transition-colors">Our Story</a>
            <a href="#menu" className="hover:text-amber-700 transition-colors">Menu Showcase</a>
            <a href="#features" className="hover:text-amber-700 transition-colors">Amenities</a>
            <a href="#why-us" className="hover:text-amber-700 transition-colors">Why Stop Here</a>
            <a href="#reviews" className="hover:text-amber-700 transition-colors">Travelers Log</a>
            <a href="#gallery" className="hover:text-amber-700 transition-colors">Gallery</a>
            <a href="#location" className="hover:text-amber-700 transition-colors">Map</a>
            <a href="#faq" className="hover:text-amber-700 transition-colors">FAQ</a>
          </nav>

          {/* Core Desktop Action Button */}
          <div className="hidden lg:block">
            <a
              href="tel:+917891014424"
              id="desktop_header_call_btn"
              className="bg-amber-700 hover:bg-amber-800 text-white text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg flex items-center space-x-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Pre-Order Meal</span>
            </a>
          </div>

          {/* Mobile direct hot links */}
          <div className="flex lg:hidden items-center space-x-2">
            <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Open 24H</span>
            </span>
            <a
              href="tel:+917891014424"
              id="mobile_header_quick_call"
              className="p-2.5 bg-amber-700 text-white rounded-full hover:bg-amber-800 shadow-md"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* CINEMATIC HERO SECTION */}
      <section id="home" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-stone-950">
        {/* Background image overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/restaurant_exterior_hero_1782456958536.jpg"
            alt="Bankey Bihari Pavitra Bhojnalay Highway Restaurant Rajasthan Front View"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35 object-center scale-105 filter contrast-110 brightness-90 transform motion-safe:animate-[pulse_8s_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/80 to-stone-950/90 z-10"></div>
          {/* Amber radiant accent light */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[120px] pointer-events-none z-10"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-20 max-w-5xl mx-auto px-4 py-16 md:py-24 text-center">
          {/* Traditional Welcome Accent */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-3 bg-amber-500/10 border border-amber-500/20 px-5 py-2 rounded-full mb-6"
          >
            <span className="text-amber-400 text-xs md:text-sm font-bold tracking-wider">
              SAHAJPUR, RAJASTHAN
            </span>
            <span className="text-stone-400">|</span>
            <span className="text-stone-300 text-xs md:text-sm font-semibold tracking-wider">WELCOME TO RAJASTHAN</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 font-serif italic block mb-2">
              बांके बिहारी
            </span>
            <span className="text-white block font-sans text-3xl md:text-5xl lg:text-6xl font-black tracking-wide">
              शुद्ध शाकाहारी होटल
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-stone-200 text-base md:text-xl font-normal max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
          >
            A Perfect Stop For Every Highway Journey <br />
            <span className="text-amber-400 text-xs md:text-sm font-bold uppercase tracking-wider block mt-3">
              Fresh Vegetarian Food <span className="text-stone-400 mx-1">•</span> Family Friendly Environment <span className="text-stone-400 mx-1">•</span> Open 24 Hours
            </span>
          </motion.p>

          {/* Action Callouts */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-14"
          >
            <a
              href="tel:+917891014424"
              id="hero_call_now_btn"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-700 hover:to-amber-950 text-white font-bold text-sm uppercase tracking-wider shadow-lg hover:shadow-amber-500/20 transition-all duration-300 flex items-center justify-center space-x-2 transform hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 text-amber-200 animate-pulse" />
              <span>Call Now (+91 78910)</span>
            </a>
            <a
              href="https://maps.app.goo.gl/CrJUyszxL7oV3DHz5"
              target="_blank"
              rel="noopener noreferrer"
              id="hero_get_directions_btn"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-stone-900 hover:bg-stone-850 text-white border border-stone-800 hover:border-amber-500/30 font-bold text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 transform hover:-translate-y-0.5"
            >
              <Navigation className="w-4 h-4 text-amber-500" />
              <span>Get Directions</span>
            </a>
            <a
              href="#menu"
              id="hero_view_menu_btn"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 text-stone-100 font-bold text-sm uppercase tracking-wider backdrop-blur-sm border border-white/10 transition-all duration-300 flex items-center justify-center space-x-1.5"
            >
              <Utensils className="w-4 h-4 text-amber-400" />
              <span>View Menu</span>
            </a>
          </motion.div>

          {/* Trust Badges Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 max-w-4xl mx-auto pt-6 border-t border-white/10"
          >
            <div className="bg-white/5 border border-white/5 p-3 rounded-xl backdrop-blur-sm flex flex-col justify-center items-center">
              <span className="text-amber-400 text-sm font-bold flex items-center space-x-0.5">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>4.4 Stars</span>
              </span>
              <span className="text-stone-400 text-[10px] uppercase tracking-wider mt-1">Google Rating</span>
            </div>
            
            <div className="bg-white/5 border border-white/5 p-3 rounded-xl backdrop-blur-sm flex flex-col justify-center items-center">
              <span className="text-stone-100 text-xs font-bold uppercase tracking-wider flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-custom"></span>
                <span>24 Hours</span>
              </span>
              <span className="text-stone-400 text-[10px] uppercase tracking-wider mt-1">Always Open</span>
            </div>

            <div className="bg-white/5 border border-white/5 p-3 rounded-xl backdrop-blur-sm flex flex-col justify-center items-center">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">100% Pure Veg</span>
              <span className="text-stone-400 text-[10px] uppercase tracking-wider mt-1">Pavitra Kitchen</span>
            </div>

            <div className="bg-white/5 border border-white/5 p-3 rounded-xl backdrop-blur-sm flex flex-col justify-center items-center col-span-1 sm:col-span-1">
              <span className="text-stone-100 text-xs font-bold uppercase tracking-wider">Family Zone</span>
              <span className="text-stone-400 text-[10px] uppercase tracking-wider mt-1">Separate Seating</span>
            </div>

            <div className="bg-white/5 border border-white/5 p-3 rounded-xl backdrop-blur-sm flex flex-col justify-center items-center col-span-2 sm:col-span-1 md:col-span-1">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center justify-center">
                <MapPin className="w-3.5 h-3.5 mr-1" />
                <span>Sahajpur</span>
              </span>
              <span className="text-stone-400 text-[10px] uppercase tracking-wider mt-1">On Highway Side</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* REASSURING HIGHWAY ALERT BAR */}
      <div className="bg-amber-50 border-y border-amber-200 py-3 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-3">
          <div className="flex items-center space-x-2 text-amber-800 text-sm font-semibold">
            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700" />
            <span>Plan Your Stop: Located right on the Jaipur-Ajmer Expressway at Sahajpur, Rajasthan.</span>
          </div>
          <a
            href="https://maps.app.goo.gl/CrJUyszxL7oV3DHz5"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-amber-950 font-bold underline hover:text-amber-800 tracking-wider uppercase shrink-0 flex items-center space-x-1"
          >
            <span>Open GPS Map</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* EMOTIONAL ABOUT / STORY SECTION */}
      <section id="story" className="py-20 px-4 md:px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Elegant Narrative Story */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase font-bold tracking-[0.25em] text-amber-700 block">
                  The Essence of Purity • पावन रसोई
                </span>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight">
                  Because Every Traveler Deserves a Clean & Peaceful Sanctuary
                </h2>
              </div>
              
              <div className="space-y-6 text-stone-600 font-sans text-base md:text-lg leading-relaxed">
                <p>
                  Long road journeys through the beautiful rustic plains of Rajasthan are breathtaking but exhausting. Hours behind the wheel, navigating dust, tolls, and heat, can leave both body and mind yearning for a welcoming oasis. We believe that you shouldn't have to compromise on health or peace of mind during your journey.
                </p>
                <p>
                  At <strong className="text-stone-900 font-bold text-amber-900">बांके बिहारी शुद्ध शाकाहारी होटल (Bankey Bihari Shuddh Shakahari Hotel)</strong>, we honor the age-old Indian tradition of <strong className="text-amber-800 font-serif italic">"Athithi Devo Bhava"</strong> (The Guest is God). Our kitchen runs on complete devotion to absolute purity, using freshly ground spices, fine quality whole-wheat flour, and local dairy produce.
                </p>
                <p>
                  We have carefully built a serene, family-friendly space away from loud truck rest lanes. Here, you can sit back, wash off the highway weariness, order delicious live-cooked Indian specialties, and re-energize with pristine comfort.
                </p>
              </div>

              {/* Dedicated Google Maps Location Callout */}
              <div className="p-6 bg-amber-50/75 rounded-2xl border border-amber-200/70 space-y-4 shadow-sm">
                <div className="flex items-center space-x-2.5">
                  <div className="p-1.5 bg-amber-600 rounded-lg text-white">
                    <MapPin className="w-5 h-5 animate-bounce" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Official Google Maps Destination</h4>
                    <p className="text-[10px] text-amber-800 font-bold uppercase tracking-wider">Sahajpur Highway Side, Rajasthan</p>
                  </div>
                </div>
                <p className="text-stone-600 text-xs md:text-sm leading-relaxed">
                  Plan your highway stop at our family-owned diner. Locate us on your mobile device instantly with one click:
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href="https://maps.app.goo.gl/CrJUyszxL7oV3DHz5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-850 hover:to-amber-950 text-white text-xs font-bold uppercase tracking-wider py-3.5 px-6 rounded-xl transition-all shadow-md transform hover:-translate-y-0.5 active:scale-95"
                  >
                    <Navigation className="w-4 h-4 text-amber-200" />
                    <span>Open Official Maps Location</span>
                  </a>
                </div>
              </div>

              {/* Story Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-amber-50 border border-amber-100 shrink-0">
                    <Check className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Prone to Cleanliness</h4>
                    <p className="text-xs text-stone-500 mt-1">Stainless dining tables, continuous sanitation, and thoroughly cleaned utensils.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-amber-50 border border-amber-100 shrink-0">
                    <Check className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Homestyle Warm Taste</h4>
                    <p className="text-xs text-stone-500 mt-1">Gentle on the stomach, prepared with fresh ingredients and adjusted spicy levels.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-amber-50 border border-amber-100 shrink-0">
                    <Check className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Quiet Family Sanctuary</h4>
                    <p className="text-xs text-stone-500 mt-1">Dedicated separate lounge where women, children, and families dine peacefully.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-amber-50 border border-amber-100 shrink-0">
                    <Check className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Live Hot Tandoor</h4>
                    <p className="text-xs text-stone-500 mt-1">Never cold or stale. Watch your rotis inflate directly over wood coal fire.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Immersive Image Display with Frame */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-700 to-amber-900 rounded-3xl transform rotate-3 scale-[1.01] opacity-10 z-0"></div>
              <div className="relative z-10 border border-stone-200 rounded-3xl overflow-hidden shadow-2xl bg-white p-3">
                <img
                  src="/src/assets/images/traditional_indian_thali_1782456973848.jpg"
                  alt="बांके बिहारी शुद्ध शाकाहारी थाली (Traditional Shuddh Shakahari Thali)"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover rounded-2xl aspect-[4/3] hover:scale-105 transition-transform duration-500"
                />
                <div className="p-4 bg-stone-50 rounded-xl mt-3 border border-stone-100">
                  <div className="flex items-center space-x-2 text-stone-700 font-serif font-bold text-sm">
                    <Award className="w-4 h-4 text-amber-600" />
                    <span>बांके बिहारी स्पेशल थाली (Special Veg Thali)</span>
                  </div>
                  <p className="text-[11px] text-stone-500 mt-1 italic">
                    Served piping hot with delicious Dal Fry, seasonal curries, fresh tandoor butter rotis, cool buttermilk (Chaas), and traditional salads.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SPECIAL FEATURES SECTION (Icon Cards) */}
      <section id="features" className="py-20 px-4 md:px-6 bg-[#faf8f5] border-t border-stone-100">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-amber-700 block">
              Designed For Highway Comfort • हमारी सुविधाएं
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-stone-900 tracking-tight">
              A Complete Highway Oasis Built Around You
            </h2>
            <p className="text-stone-500 text-sm md:text-base">
              We understand the needs of road commuters. Every service at our establishment is optimized for safety, freshness, and refreshment.
            </p>
          </div>

          {/* Grid of Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {FEATURES.map((feat) => (
              <div
                key={feat.id}
                className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-amber-500/20 transition-all duration-300 relative group corner-border"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-amber-100 transition-transform">
                  {getFeatureIcon(feat.iconName)}
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-bold text-stone-900 text-base md:text-lg group-hover:text-amber-800 transition-colors">
                      {feat.title}
                    </h3>
                  </div>
                  <p className="text-[10px] text-amber-700 font-bold uppercase tracking-widest block font-display">
                    {feat.hindiTitle}
                  </p>
                  <p className="text-stone-500 text-xs md:text-sm leading-relaxed pt-1">
                    {feat.description}
                  </p>
                </div>

                {/* Specific unconfirmed data warning as required by instructions */}
                {feat.title.includes('Parking') && (
                  <div className="mt-3 py-1.5 px-2.5 bg-amber-50/50 border border-amber-200/50 rounded-lg text-[10px] text-amber-800 flex items-center space-x-1 font-medium">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                    <span>Please verify direct capacity with the owner on arrival.</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION (Comparison Cards) */}
      <section id="why-us" className="py-20 px-4 md:px-6 bg-stone-900 text-stone-100 overflow-hidden relative">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom_left,rgba(217,119,6,0.06),transparent_50%)]"></div>
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(180,83,9,0.04),transparent_50%)]"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-amber-400 block">
              The Bankey Bihari Standard • क्यों चुनें बांके बिहारी
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              We Redefine the Highway Dining Standard
            </h2>
            <p className="text-stone-400 text-xs md:text-sm">
              Don’t settle for generic, oily roadside dhabas. Here is how we prioritize your digestive comfort and family's luxury transit needs.
            </p>
          </div>

          {/* Side-by-Side Comparison Layout or Bento Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {COMPARISON_CARDS.map((card, i) => (
              <div
                key={card.id}
                className="bg-stone-950/75 border border-stone-800 rounded-2xl p-8 hover:border-amber-500/30 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
              >
                {/* Visual Number Motif */}
                <div className="absolute -top-6 -right-4 font-serif text-8xl font-black text-stone-800/20 select-none group-hover:text-amber-500/5 transition-colors">
                  0{i + 1}
                </div>

                <div className="space-y-6">
                  {/* Highlight Pill */}
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold uppercase tracking-wider">
                    {card.highlight}
                  </span>

                  <h3 className="font-serif text-xl md:text-2xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-stone-400 text-sm leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-6 mt-8 border-t border-stone-850 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-stone-500">Service Metric</span>
                  <span className="font-display font-bold text-amber-400 text-sm md:text-base tracking-wider">{card.metric}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick interactive planner helper */}
          <div className="mt-16 bg-gradient-to-r from-amber-700/10 to-amber-900/10 border border-amber-500/20 rounded-2xl p-6 md:p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 space-y-2">
                <h4 className="font-serif text-lg font-bold text-amber-400">Estimate Your Transit Time</h4>
                <p className="text-stone-400 text-xs leading-relaxed">
                  Calculate your driving duration directly to our restaurant (Sahajpur Highway Side). Perfect for coordinating meal breaks!
                </p>
              </div>

              <div className="md:col-span-3">
                <label className="block text-[10px] font-semibold text-stone-400 uppercase tracking-wider mb-1.5">Starting From</label>
                <select
                  value={startCity}
                  onChange={(e) => setStartCity(e.target.value)}
                  className="w-full bg-stone-950 text-stone-100 text-xs rounded-lg border border-stone-800 p-2.5 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
                >
                  <option value="jaipur">Jaipur City</option>
                  <option value="ajmer">Ajmer City</option>
                  <option value="kishangarh">Kishangarh</option>
                  <option value="delhi">New Delhi</option>
                </select>
              </div>

              <div className="md:col-span-4 bg-stone-950/80 p-4 rounded-xl border border-stone-850 flex items-center space-x-4">
                <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-stone-500 uppercase tracking-widest">Driving Duration</div>
                  <div className="text-sm font-bold text-stone-100">{travelTimeDetails.duration}</div>
                  <div className="text-[10px] text-amber-500/85 font-medium mt-0.5">{travelTimeDetails.distance} ({travelTimeDetails.route})</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* POPULAR FOOD SECTION */}
      <section id="menu" className="py-20 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-amber-700 block">
              Purity on Your Plate • भोजन सूची
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-stone-900 tracking-tight">
              Savor Authentic Indian Flavors
            </h2>
            <p className="text-stone-500 text-xs md:text-sm">
              Prepared by seasoned traditional chefs. All menu items are strictly pure vegetarian and prepared using clean, filtered ingredients.
            </p>
          </div>

          {/* Interactive Spice Level Planner Banner */}
          <div className="max-w-3xl mx-auto mb-10 bg-amber-50 border border-amber-200 p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center md:text-left">
              <span className="font-bold text-amber-900 text-sm flex items-center justify-center md:justify-start space-x-1">
                <Flame className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Custom Spice Preferences</span>
              </span>
              <p className="text-xs text-stone-500">Choose how spicy you want our chefs to cook your curries during pre-order!</p>
            </div>
            
            <div className="flex bg-white border border-stone-200 p-1.5 rounded-xl space-x-1 text-xs shrink-0">
              <button
                onClick={() => setSpicePreference('mild')}
                className={`px-3 py-1.5 rounded-lg transition-all ${spicePreference === 'mild' ? 'bg-amber-100 text-amber-900 font-bold' : 'text-stone-600 hover:text-stone-900'}`}
              >
                Safe (Mild)
              </button>
              <button
                onClick={() => setSpicePreference('medium')}
                className={`px-3 py-1.5 rounded-lg transition-all ${spicePreference === 'medium' ? 'bg-amber-100 text-amber-900 font-bold' : 'text-stone-600 hover:text-stone-900'}`}
              >
                Standard (Medium)
              </button>
              <button
                onClick={() => setSpicePreference('rajasthani')}
                className={`px-3 py-1.5 rounded-lg transition-all ${spicePreference === 'rajasthani' ? 'bg-amber-700 text-white font-bold' : 'text-stone-600 hover:text-stone-900'}`}
              >
                Rajasthani (Spicy!)
              </button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {[
              { id: 'all', label: 'All Specialties' },
              { id: 'main', label: 'Main Curries' },
              { id: 'bread', label: 'Breads & Rotis' },
              { id: 'rice', label: 'Basmati Rice' },
              { id: 'beverage', label: 'Beverages / Chai' },
              { id: 'snack', label: 'Travel Snacks' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${activeCategory === cat.id ? 'bg-amber-700 text-white shadow-md' : 'bg-stone-50 text-stone-600 hover:bg-stone-100'}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredMenuItems.map((item: MenuItem) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="bg-white border border-stone-100 rounded-2xl shadow-sm hover:shadow-md hover:border-amber-500/10 overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    {/* Food Image Container */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                      <img
                        src={item.image}
                        alt={`${item.name} - ${item.hindiName}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/60 to-transparent p-3">
                        <p className="font-display font-semibold text-white text-xs tracking-wider">
                          {item.hindiName}
                        </p>
                      </div>

                      {/* Popular Badge */}
                      {item.isPopular && (
                        <span className="absolute top-3 right-3 bg-amber-600 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md">
                          Popular
                        </span>
                      )}

                      {/* Demo Watermark */}
                      <span className="absolute top-3 left-3 bg-black/60 text-stone-200 text-[8px] font-medium tracking-wider px-2 py-0.5 rounded backdrop-blur-xs">
                        Demo Dish
                      </span>
                    </div>

                    {/* Food Details */}
                    <div className="p-5 space-y-2">
                      <div className="flex justify-between items-baseline">
                        <h4 className="font-bold text-stone-900 text-sm md:text-base group-hover:text-amber-800 transition-colors">
                          {item.name}
                        </h4>
                      </div>
                      <p className="text-stone-500 text-xs leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Menu Pricing Warning and Action */}
                  <div className="p-5 pt-0 mt-2">
                    <div className="py-2 px-3 bg-stone-50 rounded-lg border border-stone-100 flex justify-between items-center text-xs">
                      <span className="text-stone-500">Estimate Price</span>
                      <span className="font-bold text-stone-900">{item.priceEstimate}</span>
                    </div>
                    {spicePreference === 'rajasthani' && item.category === 'main' && (
                      <p className="text-[10px] text-amber-800 font-medium mt-2 flex items-center space-x-1 animate-pulse">
                        <span>🔥 Spicy Rajasthani prep requested!</span>
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Representative Disclaimer Section */}
          <div className="mt-12 text-center bg-stone-50 border border-stone-200 p-6 rounded-2xl max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center space-x-1 text-xs text-amber-700 font-bold uppercase tracking-widest">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Owner Notice • डेमो सामग्री</span>
            </span>
            <p className="text-[11px] md:text-xs text-stone-500 leading-relaxed">
              * The menu and estimated pricing shown are representative demo items. Kindly verify the live daily specialties, rates, and seasonal specials directly with the host on your arrival, or by dialling our contact phone line.
            </p>
            <div className="pt-2">
              <a
                href="tel:+917891014424"
                className="inline-flex items-center space-x-1.5 text-xs text-amber-800 font-bold hover:text-amber-950 underline"
              >
                <span>Call +91 78910 14424 to ask today's menu</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* TRAVELERS LOG & CUSTOMER REVIEWS (Google Dashboard) */}
      <section id="reviews" className="py-20 px-4 md:px-6 bg-[#faf8f5] border-y border-stone-100">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Overall Stats & Submission form */}
            <div className="lg:col-span-4 space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase font-bold tracking-[0.25em] text-amber-700 block">
                  Honest Opinions • ग्राहक समीक्षा
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-stone-900 tracking-tight">
                  Trusted by 100s of Road Travelers
                </h2>
                <p className="text-stone-500 text-xs md:text-sm">
                  We maintain a stellar standing based on quick transit feedback. Check our ratings or leave a live review!
                </p>
              </div>

              {/* Big Stat Box */}
              <div className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm flex items-center justify-between">
                <div>
                  <div className="text-4xl font-serif font-extrabold text-stone-900 flex items-baseline">
                    4.4
                    <span className="text-xs text-stone-400 font-sans ml-1">/ 5.0</span>
                  </div>
                  <div className="flex text-amber-400 my-1">
                    {[1, 2, 3, 4].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-current" />
                    ))}
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400 opacity-60" />
                  </div>
                  <p className="text-xs text-stone-500">Based on 15+ Google reviews</p>
                </div>

                <div className="text-right">
                  <span className="text-xs uppercase font-bold tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full inline-block">
                    Verified Stop
                  </span>
                  <p className="text-[10px] text-stone-400 mt-1.5 font-medium">Sahajpur Rajasthan</p>
                </div>
              </div>

              {/* Leave a quick review (Interactive UI feature) */}
              <div className="bg-white border border-stone-150 rounded-2xl p-6 shadow-sm space-y-4">
                <h4 className="font-serif font-bold text-stone-900 text-base">Write a Quick Feedback</h4>
                
                {reviewSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-4 rounded-xl space-y-1">
                    <p className="font-bold">✓ Feedback Logged Locally!</p>
                    <p className="text-stone-500">Thank you for sharing your highway dining feedback. It will be showcased live on this session.</p>
                  </div>
                ) : (
                  <form onSubmit={handleAddReview} className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Anand Goyal"
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-lg border border-stone-200 focus:border-amber-500 outline-none"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Star Rating</label>
                      <div className="flex space-x-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setReviewRating(star)}
                            className="p-1 text-amber-400 hover:scale-110 transition-transform"
                          >
                            <Star className={`w-5 h-5 ${star <= reviewRating ? 'fill-amber-400' : 'text-stone-300'}`} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1">Feedback Message</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="How was your food and the seating cleanliness?"
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-lg border border-stone-200 focus:border-amber-500 outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-bold uppercase tracking-widest py-2.5 rounded-lg transition-colors"
                    >
                      Post Review
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column: Testimonials List */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-stone-800 text-sm uppercase tracking-widest">Traveler Feedbacks</h3>
                <span className="text-[10px] text-stone-500 font-semibold bg-stone-100 py-1 px-2.5 rounded">
                  {allReviews.length} Reviews Showed
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {allReviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-white border border-stone-100 rounded-2xl p-6 shadow-sm space-y-4 hover:border-amber-500/10 transition-colors relative"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-stone-900 text-sm md:text-base">{review.name}</h4>
                        <p className="text-[10px] text-stone-500 font-medium">{review.role}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-[9px] uppercase tracking-wider font-bold bg-amber-50 border border-amber-200 text-amber-800 px-2 py-0.5 rounded-full">
                          {review.source}
                        </span>
                        <span className="text-[10px] text-stone-400 mt-1 font-medium">{review.date}</span>
                      </div>
                    </div>

                    <div className="flex text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-amber-400' : 'text-stone-200'}`} />
                      ))}
                    </div>

                    <p className="text-stone-600 text-xs md:text-sm leading-relaxed italic">
                      "{review.text}"
                    </p>

                    <div className="flex items-center space-x-2 text-[10px] text-stone-400 pt-2 border-t border-stone-50">
                      <ThumbsUp className="w-3.5 h-3.5 text-stone-400" />
                      <span>Was this review helpful?</span>
                      <span className="text-amber-800 hover:underline cursor-pointer font-bold">Helpful (4)</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Verified Disclaimer */}
              <p className="text-[10px] text-stone-400 italic text-center leading-relaxed">
                * Testimonials featured above represent customer feedback experiences, written as sample mock-ups modeled on the real-world hospitality standards of Bankey Bihari Pavitra Bhojnalay.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* MODERN PHOTO GALLERY SECTION WITH INTERACTIVE LIGHTBOX */}
      <section id="gallery" className="py-20 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-amber-700 block">
              A Visual Tour • सुंदर छवि गैलरी
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-stone-900 tracking-tight">
              Explore Our Authentic Dining Experience
            </h2>
            <p className="text-stone-500 text-xs md:text-sm">
              Click any picture to expand. All imagery displays our dedication to culinary beauty, structural hygiene, and elite presentation.
            </p>
          </div>

          {/* Grid Layout of Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((gItem) => (
              <div
                key={gItem.id}
                onClick={() => setLightboxImage(gItem.image)}
                className="bg-stone-50 border border-stone-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={gItem.image}
                    alt={gItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white/95 text-stone-900 px-4 py-2 rounded-full text-xs font-bold shadow-md transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      Expand Photo
                    </span>
                  </div>

                  {/* Representative Label Badge */}
                  <span className="absolute top-3 left-3 bg-black/65 text-stone-200 text-[8px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded backdrop-blur-xs">
                    Demo Placeholder
                  </span>
                </div>

                <div className="p-4 bg-white flex justify-between items-center border-t border-stone-50">
                  <div>
                    <h4 className="font-bold text-stone-900 text-xs md:text-sm group-hover:text-amber-800 transition-colors">
                      {gItem.title}
                    </h4>
                    <p className="text-[10px] text-amber-700 font-bold uppercase tracking-wider font-display mt-0.5">{gItem.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Expanded Lightbox View Modal */}
          <AnimatePresence>
            {lightboxImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setLightboxImage(null)}
              >
                <button
                  onClick={() => setLightboxImage(null)}
                  className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  className="max-w-4xl max-h-[80vh] overflow-hidden rounded-2xl bg-stone-950 border border-stone-800 p-2 shadow-2xl relative"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={lightboxImage}
                    alt="Expanded Premium View of Bankey Bihari Pavitra Bhojnalay"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[75vh] object-contain rounded-xl"
                  />
                  <div className="p-4 text-center">
                    <p className="text-stone-400 text-xs">Representative Demo Photo • Bankey Bihari Pavitra Bhojnalay</p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* EMBEDDED MAP & INTERACTIVE LOCATION DETAILS */}
      <section id="location" className="py-20 px-4 md:px-6 bg-[#faf8f5] border-t border-stone-150">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Hand: Details & Route Information */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase font-bold tracking-[0.25em] text-amber-700 block">
                  Find Us on Highway • हमारा स्थान
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-stone-900 tracking-tight">
                  Easy to Reach directly from Jaipur-Ajmer Expressway
                </h2>
                <p className="text-stone-500 text-sm leading-relaxed">
                  Located strategically on the highway side in Sahajpur, Rajasthan. Easy vehicular access with broad entry lines ensures safe parking for buses, SUVs, and cars.
                </p>
              </div>

              {/* Address details table card */}
              <div className="bg-white border border-stone-150 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-start space-x-3.5 pb-4 border-b border-stone-100">
                  <div className="p-2 bg-amber-50 rounded-lg text-amber-700 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-stone-400 uppercase tracking-widest font-semibold">Exact Address / GPS Location</div>
                    <p className="text-stone-900 font-bold text-sm mt-0.5">FQXV+9RW, Sahajpur, Rajasthan, India</p>
                    <p className="text-stone-500 text-xs mt-1">Directly on the highway corridor</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 pb-4 border-b border-stone-100">
                  <div className="p-2 bg-amber-50 rounded-lg text-amber-700 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-stone-400 uppercase tracking-widest font-semibold">Opening Hours</div>
                    <p className="text-stone-900 font-bold text-sm mt-0.5">Open 24 Hours • 7 Days a week</p>
                    <p className="text-stone-500 text-xs mt-1">Hot vegetarian food available even at midnight</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="p-2 bg-amber-50 rounded-lg text-amber-700 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-stone-400 uppercase tracking-widest font-semibold">Emergency / Order Call line</div>
                    <p className="text-stone-900 font-bold text-sm mt-0.5">+91 78910 14424</p>
                    <p className="text-stone-500 text-xs mt-1">Tap to speak with owner for group food pre-orders</p>
                  </div>
                </div>
              </div>

              {/* Driving navigation actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://maps.app.goo.gl/CrJUyszxL7oV3DHz5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold uppercase tracking-wider py-4 px-6 rounded-xl transition-all shadow-md text-center flex items-center justify-center space-x-2"
                >
                  <Navigation className="w-4 h-4 text-amber-200" />
                  <span>Start Google Maps GPS</span>
                </a>
              </div>
            </div>

            {/* Right Hand: Embedded Map iFrame */}
            <div className="lg:col-span-7">
              <div className="border border-stone-200 rounded-3xl overflow-hidden shadow-xl bg-white p-3 aspect-video md:aspect-[16/10]">
                {/* Embedded Map iFrame pointing to Sahajpur, Rajasthan using simple query */}
                <iframe
                  title="Google Map location of Bankey Bihari Pavitra Bhojnalay Sahajpur"
                  src="https://maps.google.com/maps?q=FQXV%2B9RW%2C%20Sahajpur%2C%20Rajasthan%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full rounded-2xl border-0"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
              <div className="flex justify-between text-[11px] text-stone-500 mt-3 px-1">
                <span>Google Plus Code: FQXV+9RW</span>
                <span className="font-semibold text-amber-800 flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mr-1"></span>
                  Verified Highway Destination
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ SECTION (Accordions) */}
      <section id="faq" className="py-20 px-4 md:px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-amber-700 block">
              Clearing Doubts • अक्सर पूछे जाने वाले सवाल
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-stone-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-stone-500 text-xs md:text-sm">
              Do you have a question regarding seating hygiene, midnight dining availability, or menu pricing? Browse our simple guides.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {FAQS.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-[#faf8f5] border border-stone-150 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full text-left p-6 flex justify-between items-center space-x-4 outline-none"
                  >
                    <span className="font-bold text-stone-900 text-sm md:text-base pr-4">
                      {faq.question}
                    </span>
                    <span className="p-1 rounded-full bg-white border border-stone-200 shrink-0 transition-transform duration-300">
                      <ChevronDown className={`w-4 h-4 text-stone-600 transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 border-t border-stone-100 bg-white/50 text-stone-600 text-xs md:text-sm leading-relaxed">
                      <p className="pt-4">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* DETAILED INTERACTIVE CONTACT HUB & CALL ACTIONS */}
      <section className="py-20 px-4 md:px-6 bg-stone-900 text-stone-100 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="bg-gradient-to-br from-amber-800 to-amber-950 border border-amber-500/20 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden relative">
            
            {/* Ambient Background Motifs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-[100px] pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* Content Side */}
              <div className="lg:col-span-7 space-y-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] bg-white/10 text-amber-300 py-1.5 px-4 rounded-full inline-block border border-white/5">
                  Direct Highway Support Line • तत्काल सहायता
                </span>
                
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                  Contact the Host directly at any Hour of the Day
                </h2>
                
                <p className="text-amber-100/80 text-sm md:text-base leading-relaxed">
                  Have a tourist group traveling via bus? Or driving through the night and want to ensure a hot thali is waiting for you? Speak to the owner directly for immediate service arrangements, customized catering, or directions support.
                </p>

                {/* Stat list */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  <div className="bg-stone-950/40 p-4 rounded-xl border border-white/5 text-center sm:text-left">
                    <p className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">Mobile Number</p>
                    <p className="text-sm font-bold text-white mt-1">+91 78910 14424</p>
                  </div>
                  <div className="bg-stone-950/40 p-4 rounded-xl border border-white/5 text-center sm:text-left">
                    <p className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">Location State</p>
                    <p className="text-sm font-bold text-white mt-1">Sahajpur, Rajasthan</p>
                  </div>
                  <div className="bg-stone-950/40 p-4 rounded-xl border border-white/5 text-center sm:text-left">
                    <p className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">Dining Purity</p>
                    <p className="text-sm font-bold text-white mt-1">100% Pure Veg</p>
                  </div>
                </div>
              </div>

              {/* Instant Call Card Side */}
              <div className="lg:col-span-5 bg-stone-950/80 rounded-2xl p-6 md:p-8 border border-white/10 space-y-6 text-center">
                <div className="space-y-2">
                  <span className="text-amber-400 text-xs uppercase tracking-widest font-bold font-display">BAKEY BIHARI BOARDS</span>
                  <h3 className="font-serif text-2xl font-bold text-white">Tap to Connect</h3>
                  <p className="text-stone-400 text-xs">Instantly connect with us over your favorite communication app.</p>
                </div>

                <div className="space-y-3">
                  {/* WhatsApp chat link setup */}
                  <a
                    href="https://wa.me/917891014424?text=Hello%20Bankey%20Bihari%20Bhojnalay,%20I%20am%20traveling%20on%20the%20highway%20and%20wanted%20to%20ask%20about%20your%20menu/location%20today."
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact_whatsapp_btn"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Instant Chat</span>
                  </a>

                  {/* Direct Dial */}
                  <a
                    href="tel:+917891014424"
                    id="contact_dial_btn"
                    className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
                  >
                    <Phone className="w-4 h-4 shrink-0 animate-pulse" />
                    <span>Call +91 78910 14424</span>
                  </a>

                  {/* Navigation Button */}
                  <a
                    href="https://maps.app.goo.gl/CrJUyszxL7oV3DHz5"
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact_map_nav_btn"
                    className="w-full bg-stone-900 hover:bg-stone-850 text-stone-100 font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-colors border border-stone-800 flex items-center justify-center space-x-2"
                  >
                    <Navigation className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>Navigate via GPS Map</span>
                  </a>
                </div>

                <div className="pt-2 text-[10px] text-stone-500">
                  * Response times are immediate. For any bulk travel bookings, kindly call 2 hours in advance.
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-950 text-stone-400 pt-16 pb-28 md:pb-12 px-4 md:px-6 border-t border-stone-900">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-stone-900">
            
            {/* Col 1: Brand Info */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-baseline space-x-1.5">
                <span className="font-display text-xl font-bold tracking-tight text-white">
                  BANKEY BIHARI
                </span>
                <span className="font-serif text-sm italic text-amber-500 font-medium">
                  Pavitra
                </span>
              </div>
              <p className="text-xs text-stone-400 uppercase tracking-widest font-semibold font-display">
                BHOJNALAY • बांके बिहारी भोजनालय
              </p>
              <p className="text-xs text-stone-500 leading-relaxed max-w-sm">
                A premium highway family food stop situated right on the Jaipur-Ajmer Expressway corridor in Sahajpur, Rajasthan. Enjoy hygienic 100% pure vegetarian Indian tastes.
              </p>
            </div>

            {/* Col 2: Navigation Links */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-serif font-bold text-white text-sm">Quick Navigation</h4>
              <ul className="grid grid-cols-2 gap-2 text-xs">
                <li><a href="#home" className="hover:text-amber-500 transition-colors">Home</a></li>
                <li><a href="#story" className="hover:text-amber-500 transition-colors">Our Story</a></li>
                <li><a href="#menu" className="hover:text-amber-500 transition-colors">Menu</a></li>
                <li><a href="#features" className="hover:text-amber-500 transition-colors">Amenities</a></li>
                <li><a href="#reviews" className="hover:text-amber-500 transition-colors">Travelers Log</a></li>
                <li><a href="#gallery" className="hover:text-amber-500 transition-colors">Gallery</a></li>
                <li><a href="#location" className="hover:text-amber-500 transition-colors">GPS Map</a></li>
                <li><a href="#faq" className="hover:text-amber-500 transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Col 3: Details & Contact */}
            <div className="md:col-span-4 space-y-4 text-xs">
              <h4 className="font-serif font-bold text-white text-sm">Location & Details</h4>
              <p className="text-stone-400 leading-relaxed">
                FQXV+9RW, Sahajpur, <br />
                Jaipur-Ajmer Highway Corridor, Rajasthan, India
              </p>
              <div className="space-y-1.5 pt-1 text-stone-500">
                <p>Phone: <a href="tel:+917891014424" className="text-amber-500 font-bold hover:underline">+91 78910 14424</a></p>
                <p>Hours: <span className="text-stone-300">Open 24 Hours, All 7 Days</span></p>
              </div>
            </div>

          </div>

          {/* Copyright, Credits and Owner Notes */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
            <div className="space-y-1 text-center md:text-left">
              <p>© 2026 Bankey Bihari Pavitra Bhojnalay. All Rights Reserved.</p>
              <p>Designed with premium Rajasthani hospitality ethos.</p>
            </div>

            <div className="text-center md:text-right space-y-1 max-w-md">
              <p>GPS Plus Code: FQXV+9RW • Sahajpur Highway Side, Rajasthan</p>
              <p className="text-[10px] text-stone-600">
                * Representative mock-up listings. Kindly verify active pricing, seasonal specialties, and parking parameters directly with the proprietor on arrival.
              </p>
            </div>
          </div>

        </div>
      </footer>

      {/* STICKY BOTTOM NAVIGATION BAR FOR MOBILE CONVERSION */}
      <div className="fixed bottom-0 inset-x-0 z-50 bg-stone-900 border-t border-stone-850 px-4 py-3 md:hidden flex justify-between items-center gap-2 shadow-2xl">
        {/* Mobile Call Button */}
        <a
          href="tel:+917891014424"
          id="sticky_mobile_call_btn"
          className="flex-1 bg-amber-700 hover:bg-amber-800 text-white py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider text-center flex items-center justify-center space-x-1.5 shadow-md active:scale-95 transition-transform"
        >
          <Phone className="w-3.5 h-3.5 text-amber-200" />
          <span>Call Now</span>
        </a>

        {/* Mobile Directions GPS Button */}
        <a
          href="https://maps.app.goo.gl/CrJUyszxL7oV3DHz5"
          target="_blank"
          rel="noopener noreferrer"
          id="sticky_mobile_directions_btn"
          className="flex-1 bg-stone-950 hover:bg-stone-900 text-white border border-stone-800 py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider text-center flex items-center justify-center space-x-1.5 shadow-md active:scale-95 transition-transform"
        >
          <Navigation className="w-3.5 h-3.5 text-amber-500" />
          <span>Directions</span>
        </a>

        {/* Mobile WhatsApp Chat Button */}
        <a
          href="https://wa.me/917891014424?text=Hello%20Bankey%20Bihari%20Bhojnalay,%20I%20am%20traveling%20on%20the%20highway%20and%20wanted%20to%20ask%20about%20your%20menu/location%20today."
          target="_blank"
          rel="noopener noreferrer"
          id="sticky_mobile_whatsapp_btn"
          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-[11px] font-bold uppercase tracking-wider text-center flex items-center justify-center space-x-1.5 shadow-md active:scale-95 transition-transform"
        >
          <MessageSquare className="w-3.5 h-3.5 text-emerald-200" />
          <span>WhatsApp</span>
        </a>
      </div>

    </div>
  );
}

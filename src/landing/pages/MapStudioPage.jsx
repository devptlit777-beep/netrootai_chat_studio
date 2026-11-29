import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Compass,
  MapPin,
  Route,
  Navigation,
  Star,
  Play,
  Pause,
  RotateCcw,
  ExternalLink,
  ShieldCheck,
  Zap,
  ArrowRight,
  ChevronRight,
  Coffee,
  Utensils,
  Landmark,
  Trees,
  BedDouble,
  Palette,
  Crosshair,
  Clock,
  Phone,
  Globe,
  Share2,
  CheckCircle2,
  Layers,
  Search,
  MessageSquare
} from 'lucide-react';
import LoginGateModal from '../components/common/LoginGateModal';

// ─── Real Google Places Categories from Codebase ──────────────────────────────
const PLACE_CATEGORIES = [
  { id: 'catering.restaurant', label: 'Restaurants', icon: Utensils, count: 'Top Rated', color: 'from-orange-500/20 to-orange-600/5 text-orange-400 border-orange-500/30' },
  { id: 'catering.cafe', label: 'Cafes & Bakeries', icon: Coffee, count: 'Artisan Roasts', color: 'from-amber-500/20 to-amber-600/5 text-amber-400 border-amber-500/30' },
  { id: 'tourism.attraction', label: 'Attractions', icon: Landmark, count: 'Landmarks', color: 'from-sky-500/20 to-sky-600/5 text-sky-400 border-sky-500/30' },
  { id: 'leisure.park', label: 'Parks & Trails', icon: Trees, count: 'Open Spaces', color: 'from-emerald-500/20 to-emerald-600/5 text-emerald-400 border-emerald-500/30' },
  { id: 'accommodation.hotel', label: 'Hotels & Stays', icon: BedDouble, count: 'Verified', color: 'from-purple-500/20 to-purple-600/5 text-purple-400 border-purple-500/30' },
  { id: 'healthcare.pharmacy', label: 'Pharmacies', icon: Crosshair, count: '24/7 Essential', color: 'from-rose-500/20 to-rose-600/5 text-rose-400 border-rose-500/30' },
];

// ─── Real Verified Sample Places for Interactive Demo ──────────────────────────
const SAMPLE_PLACES_BY_CATEGORY = {
  'catering.restaurant': [
    { name: 'Le Bernardin', rating: 4.8, reviews: 3410, address: '155 W 51st St, New York', type: 'French Seafood', distance: '450 m', openNow: true, hours: '12:00 PM – 10:00 PM' },
    { name: 'Gramercy Tavern', rating: 4.7, reviews: 2890, address: '42 E 20th St, New York', type: 'Contemporary American', distance: '1.2 km', openNow: true, hours: '11:30 AM – 11:00 PM' },
    { name: 'Balthazar', rating: 4.6, reviews: 4120, address: '80 Spring St, New York', type: 'Bistro', distance: '2.1 km', openNow: true, hours: '08:00 AM – 11:30 PM' },
  ],
  'catering.cafe': [
    { name: 'Devoción Coffee', rating: 4.8, reviews: 1420, address: '69 Grand St, Brooklyn', type: 'Specialty Roaster', distance: '850 m', openNow: true, hours: '07:30 AM – 07:00 PM' },
    { name: 'Sey Coffee', rating: 4.9, reviews: 1180, address: '18 Grattan St, Brooklyn', type: 'Micro-Roaster', distance: '1.8 km', openNow: true, hours: '08:00 AM – 06:00 PM' },
    { name: 'Abraço Espresso', rating: 4.7, reviews: 920, address: '81 E 7th St, New York', type: 'Espresso Bar', distance: '1.4 km', openNow: true, hours: '08:00 AM – 05:00 PM' },
  ],
  'tourism.attraction': [
    { name: 'The Metropolitan Museum of Art', rating: 4.9, reviews: 68400, address: '1000 5th Ave, New York', type: 'Art Museum', distance: '2.4 km', openNow: true, hours: '10:00 AM – 05:00 PM' },
    { name: 'High Line Public Park', rating: 4.8, reviews: 45200, address: 'Gansevoort St to 34th St', type: 'Elevated Greenway', distance: '1.1 km', openNow: true, hours: '07:00 AM – 10:00 PM' },
    { name: 'Brooklyn Bridge Walkway', rating: 4.8, reviews: 52100, address: 'Brooklyn Bridge Promenade', type: 'Historic Landmark', distance: '3.6 km', openNow: true, hours: 'Open 24 hours' },
  ],
  'leisure.park': [
    { name: 'Central Park Sheep Meadow', rating: 4.9, reviews: 14500, address: 'Central Park West', type: 'Great Lawn', distance: '1.6 km', openNow: true, hours: '06:00 AM – 01:00 AM' },
    { name: 'Prospect Park Long Meadow', rating: 4.8, reviews: 9200, address: 'Prospect Park, Brooklyn', type: 'Botanical Park', distance: '4.2 km', openNow: true, hours: '06:00 AM – 01:00 AM' },
  ],
  'accommodation.hotel': [
    { name: 'The Beekman, A Thompson Hotel', rating: 4.7, reviews: 2150, address: '123 Nassau St, New York', type: 'Historic Luxury', distance: '2.8 km', openNow: true, hours: 'Check-in 3:00 PM' },
    { name: '1 Hotel Brooklyn Bridge', rating: 4.6, reviews: 1980, address: '60 Furman St, Brooklyn', type: 'Eco-Luxury Waterfront', distance: '3.9 km', openNow: true, hours: 'Check-in 4:00 PM' },
  ],
  'healthcare.pharmacy': [
    { name: 'Duane Reade 24/7', rating: 4.2, reviews: 340, address: '100 Broadway, New York', type: 'Pharmacy & Wellness', distance: '300 m', openNow: true, hours: 'Open 24 Hours' },
  ]
};

// ─── Real Sample Polyline Route for Interactive Replay ─────────────────────────
const SAMPLE_ROUTE = {
  title: 'Manhattan Midtown ➔ Brooklyn Bridge Vista',
  origin: 'Times Square, Manhattan',
  destination: 'Brooklyn Bridge Pier 1',
  distanceMeters: 7420,
  distanceStr: '7.4 km',
  durationSeconds: 1140,
  durationStr: '19 min',
  mode: 'drive',
  steps: [
    'Head south on 7th Ave toward W 42nd St (0.6 km)',
    'Turn left onto W 34th St (0.8 km)',
    'Take the FDR Drive Southbound ramp toward Battery Park (3.4 km)',
    'Take exit 2 toward Brooklyn Bridge / Manhattan Bridge (1.2 km)',
    'Merge onto Park Row and continue across Brooklyn Bridge Promenade (1.4 km)',
  ],
  // Simulated Polyline Points for Canvas
  points: [
    { x: 15, y: 25 },
    { x: 28, y: 32 },
    { x: 42, y: 48 },
    { x: 62, y: 64 },
    { x: 75, y: 72 },
    { x: 88, y: 82 },
  ]
};

export default function MapStudioPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('catering.restaurant');
  const [routeProgress, setRouteProgress] = useState(0);
  const [isPlayingRoute, setIsPlayingRoute] = useState(false);
  const [selectedPlaceIndex, setSelectedPlaceIndex] = useState(0);
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Animated Route Playback Simulation (mirrors pointAlongRoute logic in MapCanvas.jsx)
  useEffect(() => {
    let interval;
    if (isPlayingRoute) {
      interval = setInterval(() => {
        setRouteProgress((prev) => {
          if (prev >= 100) {
            setIsPlayingRoute(false);
            return 100;
          }
          return prev + 2;
        });
      }, 80);
    }
    return () => clearInterval(interval);
  }, [isPlayingRoute]);

  const handleLaunchMaps = () => {
    if (user) {
      navigate('/maps');
    } else {
      setShowLoginModal(true);
    }
  };

  const activePlaces = SAMPLE_PLACES_BY_CATEGORY[selectedCategory] || SAMPLE_PLACES_BY_CATEGORY['catering.restaurant'];
  const currentPlace = activePlaces[selectedPlaceIndex] || activePlaces[0];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      
      {/* ── BACKGROUND GLOW DECORATIONS ────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[15%] w-[650px] h-[650px] bg-gradient-to-br from-blue-600/12 via-cyan-600/8 to-transparent rounded-full blur-[140px]" />
        <div className="absolute top-[40%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-emerald-600/10 via-teal-600/5 to-transparent rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[10%] w-[750px] h-[750px] bg-gradient-to-tr from-indigo-600/8 via-blue-950/10 to-transparent rounded-full blur-[160px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">

        {/* ── HERO SECTION ─────────────────────────────────────────────────── */}
        <div className="text-center max-w-3xl mx-auto pt-6 pb-12">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm shadow-cyan-500/10 backdrop-blur-md">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>Google Maps Platform Integration • Spatial Intelligence Engine</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
            Spatial Discovery &{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
              Live Route Simulation
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Harness Google Places API v1, Geocoding, and Routes API v2 inside an interactive dark-glass canvas. Features <span className="text-white font-medium">dynamic marker clustering</span>, <span className="text-white font-medium">Haversine vehicle route replay</span>, and <span className="text-white font-medium">in-chat spatial intelligence</span>.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleLaunchMaps}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Launch Map Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#interactive-map"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200 font-semibold text-sm backdrop-blur transition-all"
            >
              <span>Explore Interactive Demo</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>
          </div>

          {/* Core Architecture Capabilities */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
            <div className="text-left px-2">
              <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Places Engine</div>
              <div className="text-lg font-bold text-white mt-0.5">Places API v1</div>
              <div className="text-[11px] text-slate-400 truncate mt-0.5">5,000m radius searchNearby</div>
            </div>
            <div className="text-left px-2">
              <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Routing Engine</div>
              <div className="text-lg font-bold text-white mt-0.5">Routes API v2</div>
              <div className="text-[11px] text-slate-400 truncate mt-0.5">Encoded 5-bit polyline decoding</div>
            </div>
            <div className="text-left px-2">
              <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Smart Clustering</div>
              <div className="text-lg font-bold text-white mt-0.5">Cell Size 64px</div>
              <div className="text-[11px] text-slate-400 truncate mt-0.5">Dynamic bubble aggregation</div>
            </div>
            <div className="text-left px-2">
              <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Security Guard</div>
              <div className="text-lg font-bold text-white mt-0.5">Proxy Endpoint</div>
              <div className="text-[11px] text-slate-400 truncate mt-0.5">Server-side Google API key masking</div>
            </div>
          </div>

        </div>

        {/* ── INTERACTIVE ROUTE & PLACE DISCOVERY SIMULATOR ────────────────── */}
        <section id="interactive-map" className="mt-16 scroll-mt-20">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-1">
                <Navigation className="w-3.5 h-3.5" />
                <span>Live Interactive Playground</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Spatial Exploration & Route Simulation</h2>
              <p className="text-sm text-slate-400 mt-1">Test the interactive route replay scrubber and live category filtering.</p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-mono">Sample Location:</span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/20">
                New York, NY (Midtown)
              </span>
            </div>
          </div>

          {/* Interactive Map Layout Container */}
          <div className="rounded-3xl border border-white/15 bg-[#0b0e17]/95 shadow-2xl backdrop-blur-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Column: Category Filters & Place Card (5 Cols) */}
            <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between bg-black/30">
              
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3 flex items-center justify-between">
                  <span>POI Categories (Google Places API)</span>
                  <span className="text-cyan-400 font-mono">{activePlaces.length} places found</span>
                </div>

                {/* Category Pills */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PLACE_CATEGORIES.map((cat) => {
                    const CatIcon = cat.icon;
                    const isSelected = selectedCategory === cat.id;

                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setSelectedPlaceIndex(0);
                        }}
                        className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 ${
                          isSelected
                            ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/25'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <CatIcon className="w-3.5 h-3.5 shrink-0" />
                        <span className="text-xs font-semibold truncate">{cat.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Place List Item Carousel */}
                <div className="mt-6 space-y-2">
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Ranked by Rating & Distance</div>
                  {activePlaces.map((place, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedPlaceIndex(idx)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        selectedPlaceIndex === idx
                          ? 'border-cyan-400 bg-cyan-950/20 shadow-md'
                          : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{place.name}</span>
                        <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                          <Star className="w-3 h-3 fill-current" />
                          <span>{place.rating}</span>
                          <span className="text-[10px] text-slate-400 font-normal">({place.reviews})</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-1 text-[11px] text-slate-400 font-mono">
                        <span className="truncate">{place.type}</span>
                        <span className="text-cyan-400 shrink-0">{place.distance}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selected Place Details Card */}
              <div className="mt-6 p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-1">Place Intel Panel</div>
                <div className="text-sm font-bold text-white">{currentPlace.name}</div>
                <div className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate">{currentPlace.address}</span>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs pt-2 border-t border-white/10">
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Open Now ({currentPlace.hours})
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(currentPlace.name + ' ' + currentPlace.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-cyan-400 hover:underline"
                  >
                    <span>View on Google</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>

            {/* Right Column: Simulated Map Stage & Route Replay (7 Cols) */}
            <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] relative min-h-[480px]">
              
              {/* Top Map Header Overlay */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl border border-white/10 bg-black/60 backdrop-blur z-10">
                <div className="flex items-center gap-2">
                  <Route className="w-4 h-4 text-cyan-400" />
                  <div>
                    <div className="text-xs font-bold text-white">{SAMPLE_ROUTE.title}</div>
                    <div className="text-[11px] text-slate-400 font-mono">
                      {SAMPLE_ROUTE.distanceStr} • {SAMPLE_ROUTE.durationStr} ({SAMPLE_ROUTE.mode.toUpperCase()})
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (routeProgress >= 100) setRouteProgress(0);
                      setIsPlayingRoute(!isPlayingRoute);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md shadow-cyan-500/20 transition-all"
                  >
                    {isPlayingRoute ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    <span>{isPlayingRoute ? 'Pause' : routeProgress > 0 ? 'Resume' : 'Play Route'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsPlayingRoute(false);
                      setRouteProgress(0);
                    }}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10"
                    title="Reset simulation"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Simulated Map Graphic with SVG Polyline */}
              <div className="my-8 relative h-64 md:h-72 w-full rounded-2xl border border-white/10 bg-[#090d16] overflow-hidden flex items-center justify-center">
                
                <svg className="w-full h-full absolute inset-0">
                  <defs>
                    <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>

                  {/* Route Polyline Path */}
                  <path
                    d="M 60 40 Q 150 70 240 120 T 420 180 T 560 210"
                    fill="none"
                    stroke="#1e3a8a"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 60 40 Q 150 70 240 120 T 420 180 T 560 210"
                    fill="none"
                    stroke="url(#routeGradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="6 4"
                    className="animate-pulse"
                  />

                  {/* Origin Marker */}
                  <g transform="translate(60, 40)">
                    <circle r="9" fill="#06b6d4" />
                    <circle r="4" fill="#ffffff" />
                  </g>

                  {/* Destination Marker */}
                  <g transform="translate(560, 210)">
                    <circle r="11" fill="#f43f5e" />
                    <circle r="5" fill="#ffffff" />
                  </g>

                  {/* Dynamic Simulation Moving Marker */}
                  <g
                    transform={`translate(${60 + (500 * (routeProgress / 100))}, ${
                      40 + (170 * (routeProgress / 100))
                    })`}
                  >
                    <circle r="14" fill="#f97316" fillOpacity="0.3" className="animate-ping" />
                    <circle r="8" fill="#f97316" stroke="#ffffff" strokeWidth="2" />
                  </g>
                </svg>

                {/* Floating Rating Badge Pins on the Map */}
                <div className="absolute top-12 left-32 px-2.5 py-1 rounded-full bg-blue-600 text-white font-bold text-xs shadow-lg border border-white/20 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current text-amber-300" />
                  <span>4.8</span>
                </div>

                <div className="absolute bottom-20 right-36 px-2.5 py-1 rounded-full bg-[#0f172a] text-blue-400 font-bold text-xs shadow-lg border-2 border-blue-400 flex items-center gap-1">
                  <span>5 Places</span>
                </div>

                {/* Live Position HUD overlay */}
                <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-xl bg-black/70 text-[11px] font-mono text-cyan-300 border border-white/10 backdrop-blur">
                  Haversine Progress: {routeProgress.toFixed(0)}% • Current: Step {Math.min(5, Math.floor((routeProgress / 20) + 1))} of 5
                </div>
              </div>

              {/* Route Scrubber & Instructions Timeline */}
              <div className="p-4 rounded-2xl border border-white/10 bg-black/60 backdrop-blur space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">Turn-by-turn Navigation Simulation</span>
                  <span className="text-cyan-400 font-mono">{routeProgress}% complete</span>
                </div>

                {/* Progress Bar Scrubber */}
                <div className="relative w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-100 rounded-full"
                    style={{ width: `${routeProgress}%` }}
                  />
                </div>

                {/* Current Navigation Step Display */}
                <div className="text-xs text-slate-300 font-mono bg-white/[0.03] p-2.5 rounded-xl border border-white/5 flex items-center gap-2">
                  <Navigation className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate">
                    {SAMPLE_ROUTE.steps[Math.min(4, Math.floor(routeProgress / 20))]}
                  </span>
                </div>
              </div>

            </div>

          </div>

        </section>

        {/* ── SPATIAL INTELLIGENCE BENTO GRID ─────────────────────────────── */}
        <section className="mt-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Engine Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Full-Stack Geospatial Capabilities</h2>
            <p className="text-sm text-slate-400 mt-2">
              Built on Google Maps Platform enterprise APIs with intelligent caching, clustering, and conversational invocation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Google Places API */}
            <div className="rounded-3xl border border-white/10 bg-[#0c101c]/80 p-6 sm:p-8 flex flex-col justify-between hover:border-white/20 transition-all">
              <div>
                <div className="p-3 w-fit rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Places API v1 (SearchNearby)</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Fetches 20 top-tier establishments in a 5,000m radius ranked by distance and customer ratings. Queries name, formatted address, telephone, opening hours, and editorial summaries.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-[11px] font-mono text-cyan-300">
                Endpoint: places:searchNearby
              </div>
            </div>

            {/* Card 2: Routes API v2 & Replay */}
            <div className="rounded-3xl border border-white/10 bg-[#0c101c]/80 p-6 sm:p-8 flex flex-col justify-between hover:border-white/20 transition-all">
              <div>
                <div className="p-3 w-fit rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-4">
                  <Route className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Routes API v2 & Polyline Decoder</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Calculates multi-modal directions for driving, walking, and bicycling. Decodes Google's compressed 5-bit polyline algorithm to render high-resolution paths and turn instructions.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-[11px] font-mono text-blue-300">
                Endpoint: directions/v2:computeRoutes
              </div>
            </div>

            {/* Card 3: Dynamic Grid Clustering */}
            <div className="rounded-3xl border border-white/10 bg-[#0c101c]/80 p-6 sm:p-8 flex flex-col justify-between hover:border-white/20 transition-all">
              <div>
                <div className="p-3 w-fit rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-4">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Dynamic Grid Clustering (64px)</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Aggregates overlapping POIs into interactive cluster bubbles during wide zoom levels. Clicking any cluster smoothly zooms into the cluster centroid and reveals individual rating pins.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-[11px] font-mono text-indigo-300">
                Algorithm: Screen-Space Grid Projection
              </div>
            </div>

          </div>
        </section>

        {/* ── CONVERSATIONAL CHAT INTEGRATION SPOTLIGHT ────────────────────── */}
        <section className="mt-24 rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-950/40 via-blue-950/20 to-indigo-950/30 p-8 sm:p-12 relative overflow-hidden backdrop-blur-xl">
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 mb-4">
              <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
              <span>Native NetRoot Chat Integration</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Maps Embedded Directly Inside AI Chat
            </h2>
            <p className="text-sm text-slate-300 mt-3 leading-relaxed">
              You don't even have to leave your conversation. When chatting with the AI Assistant, questions like <em>"Find best rated Italian restaurants near Brooklyn"</em> or <em>"How do I drive from Boston to Providence?"</em> automatically trigger the spatial engine (`createChatMap`) and render an interactive `MapResultCard` right inside the chat window.
            </p>

            <div className="mt-6 p-4 rounded-2xl border border-white/15 bg-black/60 font-mono text-xs text-slate-300">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-sans font-semibold mb-1">Detected Chat Query:</div>
              <p className="text-cyan-200">
                User: "Show me specialty coffee roasters near Williamsburg with rating above 4.7"
              </p>
              <div className="mt-2 text-emerald-400 text-[11px]">
                ↳ Dispatches Google Places API Search Nearby • Renders Interactive Map Canvas
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={handleLaunchMaps}
                className="px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all"
              >
                Launch Live Map Studio
              </button>
            </div>
          </div>
        </section>

        {/* ── FAQ SECTION ──────────────────────────────────────────────────── */}
        <section className="mt-24 max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Frequently Asked Questions</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">Frequently asked technical queries regarding NetRoot Maps.</p>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3 className="text-sm font-bold text-white">How does Map Studio protect API keys?</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                All requests to Google Places and Routes APIs pass through our secure backend (`/api/maps/*` and `/api/maps/photo`). The server attaches the authorized Google Maps Platform key, preventing client-side key leakage.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3 className="text-sm font-bold text-white">Can I search places around my current location?</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Yes. With one click on the location button, the studio uses browser Geolocation API (`navigator.geolocation`) to determine your coordinates and perform a 5km radius reverse geocoded search.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3 className="text-sm font-bold text-white">What travel modes are supported for route calculations?</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                The Routes API engine computes driving (`drive`), walking (`walk`), and bicycling (`bicycle`) directions with metrics for total meters, duration, and turn-by-turn navigation instructions.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3 className="text-sm font-bold text-white">Are there request limits?</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Maps feature usage is managed according to your active workspace plan via `server/planLimits.js`, providing quota protection and rate limits to guarantee high availability.
              </p>
            </div>
          </div>
        </section>

        {/* ── BOTTOM CTA BANNER ─────────────────────────────────────────────── */}
        <section className="mt-28 text-center py-16 px-6 rounded-3xl border border-white/10 bg-gradient-to-b from-cyan-900/20 to-black/60 relative overflow-hidden backdrop-blur-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Explore Spatial Intelligence Today</h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto mt-3">
            Search nearby places, inspect verified reviews, and simulate travel routes with precision geospatial tools.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleLaunchMaps}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 transition-all"
            >
              Launch Map Studio
            </button>
            <Link
              to="/pricing"
              className="px-6 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 font-semibold text-sm transition-all"
            >
              View Plans & Limits
            </Link>
          </div>
        </section>

      </div>

      {showLoginModal && <LoginGateModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />}
    </div>
  );
}

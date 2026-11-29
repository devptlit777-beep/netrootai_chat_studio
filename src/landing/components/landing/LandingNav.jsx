import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import {
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Presentation,
  Image as ImageIcon,
  Film,
  MessageSquare,
  Cpu,
  Terminal,
  CreditCard,
  Globe,
  BookOpen,
  Layers,
  Compass,
} from 'lucide-react';

const STUDIO_ITEMS = [
  { to: '/video-studio', label: 'Video Studio', icon: Film },
  { to: '/showcase/image', label: 'Image Studio', icon: ImageIcon },
  { to: '/showcase/ppt', label: 'PPT Studio', icon: Presentation },
  { to: '/showcase/workflow', label: 'Workflow Studio', icon: Layers },
  { to: '/showcase/maps', label: 'Map Studio', icon: Compass },
  { to: '/chat', label: 'Trial Chat', icon: MessageSquare },
];

export default function LandingNav() {
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [studiosOpen, setStudiosOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setStudiosOpen(false);
  }, [location.pathname]);

  const isStudioActive =
    location.pathname.startsWith('/showcase/') ||
    location.pathname === '/video-studio' ||
    location.pathname === '/workflow-studio' ||
    location.pathname === '/map-studio' ||
    location.pathname === '/image-studio' ||
    location.pathname === '/edit-studio' ||
    location.pathname === '/maps' ||
    location.pathname === '/ppt-studio' ||
    location.pathname === '/chat' ||
    location.pathname === '/trial-chat';

  const isDocsActive = location.pathname === '/docs' || location.pathname === '/help';
  const isAboutActive = location.pathname === '/about-us' || location.pathname === '/about';

  const navLinkClass = (active) =>
    `relative py-1.5 text-xs sm:text-sm transition-colors ${
      active
        ? 'text-white font-semibold after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-blue-500'
        : 'text-slate-300 font-medium hover:text-white'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-[#070709]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-lg shadow-black/60 py-3.5'
        : 'bg-[#070709]/35 backdrop-blur-md border-b border-white/[0.04] py-4'
        }`}
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* ── Brand Logo ── */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="relative w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 p-[1.5px] shadow-sm shadow-blue-500/20 group-hover:border-blue-400/50 transition-all shrink-0">
            <div className="w-full h-full bg-[#090b12] rounded-[10px] flex items-center justify-center p-1.5 overflow-hidden">
              <img
                src="/image.png"
                alt="NetRoot AI"
                className="w-full h-full object-contain filter drop-shadow-[0_0_6px_rgba(37,99,235,0.4)] group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
          <span className="font-extrabold text-lg tracking-tight text-white flex items-center">
            NetRoot&nbsp;<span className="text-blue-500">AI</span>&nbsp;
            <span className="text-slate-200 font-semibold text-base">ChatBix</span>
          </span>
        </Link>

        {/* ── Desktop Navigation: Clean, Open & Unboxed ── */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
          {/* Studios Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setStudiosOpen(true)}
            onMouseLeave={() => setStudiosOpen(false)}
          >
            <button
              type="button"
              onClick={() => setStudiosOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 cursor-pointer ${navLinkClass(isStudioActive)}`}
            >
              <span>Studios</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${studiosOpen ? 'rotate-180 text-white' : ''
                  }`}
              />
            </button>

            {studiosOpen && (
              <div className="absolute top-full left-0 pt-2.5 z-50">
                <div className="w-48 p-1.5 rounded-xl bg-[#0c0f18]/95 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/80 animate-in fade-in slide-in-from-top-1 duration-150">
                  {STUDIO_ITEMS.map(({ to, label, icon: Icon }) => {
                    const active = location.pathname === to;
                    return (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => setStudiosOpen(false)}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors ${active
                          ? 'bg-white/[0.08] text-white font-semibold'
                          : 'text-slate-300 font-medium hover:text-white hover:bg-white/[0.06]'
                          }`}
                      >
                        <Icon
                          className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-blue-400' : 'text-slate-400'
                            }`}
                        />
                        <span>{label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/models" className={({ isActive }) => navLinkClass(isActive)}>
            Models
          </NavLink>

          <NavLink to="/pricing" className={({ isActive }) => navLinkClass(isActive)}>
            Pricing
          </NavLink>

          <NavLink to="/docs" className={() => navLinkClass(isDocsActive)}>
            Docs
          </NavLink>

          <NavLink to="/developers" className={({ isActive }) => navLinkClass(isActive)}>
            Developer API
          </NavLink>

          <NavLink to="/about-us" className={() => navLinkClass(isAboutActive)}>
            About Us
          </NavLink>
        </nav>

        {/* ── Action CTAs ── */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          {user ? (
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Open Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-2 transition-colors"
              >
                Sign In
              </Link>

              <Link
                to="/chat"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-sm shadow-blue-500/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                <span>Try Chat Free</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </>
          )}
        </div>

        {/* ── Mobile Menu Toggle Button ── */}
        <div className="flex lg:hidden items-center gap-2">
          {user ? (
            <Link
              to="/dashboard"
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-blue-600 text-white shadow-sm"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              to="/chat"
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-blue-600 text-white shadow-sm"
            >
              Try Free
            </Link>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white rounded-lg bg-white/5"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Dropdown Drawer ── */}
      {mobileMenuOpen && (
        <div className="lg:hidden mx-4 mt-3 p-4 rounded-2xl glass-panel border border-white/10 space-y-2 animate-in fade-in slide-in-from-top-4 bg-[#0c0f18]/95 backdrop-blur-xl shadow-2xl">
          <Link
            to="/chat"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-sm text-blue-300 font-semibold"
          >
            <span className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-400" />
              Trial Chat (7 Free Prompts)
            </span>
            <ArrowRight className="w-4 h-4 text-blue-400" />
          </Link>

          <Link
            to="/video-studio"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-sm text-slate-200"
          >
            <span className="flex items-center gap-2">
              <Film className="w-4 h-4 text-blue-400" />
              Video Studio
            </span>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </Link>

          <Link
            to="/showcase/image"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-sm text-slate-200"
          >
            <span className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-blue-400" />
              Image Studio
            </span>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </Link>

          <Link
            to="/showcase/ppt"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-sm text-slate-200"
          >
            <span className="flex items-center gap-2">
              <Presentation className="w-4 h-4 text-blue-400" />
              PPT Studio
            </span>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </Link>

          <Link
            to="/showcase/workflow"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-sm text-slate-200"
          >
            <span className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-400" />
              Workflow Studio
            </span>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </Link>

          <Link
            to="/showcase/maps"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-sm text-slate-200"
          >
            <span className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-blue-400" />
              Map Studio
            </span>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </Link>

          <Link
            to="/models"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-sm text-slate-200"
          >
            <span className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-400" />
              Models Fleet (500+)
            </span>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </Link>

          <Link
            to="/pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-sm text-slate-200"
          >
            <span className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-blue-400" />
              Pricing &amp; Wallet
            </span>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </Link>

          <Link
            to="/docs"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-sm text-slate-200"
          >
            <span className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-400" />
              Documentation
            </span>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </Link>

          <Link
            to="/developers"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-sm text-slate-200"
          >
            <span className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-blue-400" />
              Developer API
            </span>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </Link>

          <Link
            to="/about-us"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/5 text-sm text-slate-200"
          >
            <span className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-400" />
              About Us
            </span>
            <ArrowRight className="w-4 h-4 text-slate-500" />
          </Link>

          <div className="pt-2 border-t border-white/10 flex gap-2">
            {user ? (
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 text-center text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center gap-2"
              >
                <span>Open Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-1/2 py-2.5 text-center text-xs font-semibold rounded-xl bg-white/5 text-slate-200"
                >
                  Sign In
                </Link>
                <Link
                  to="/chat"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-1/2 py-2.5 text-center text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-500 text-white"
                >
                  Try Chat Free
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

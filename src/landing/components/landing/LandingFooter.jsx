import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { ArrowRight, Globe, Mail } from 'lucide-react';

export default function LandingFooter() {
  const { user } = useAuth();

  return (
    <footer className="border-t border-white/10 bg-[#06070a] relative overflow-hidden pt-14 pb-10">
      {/* Background Subtle Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[300px] bg-blue-900/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="w-full px-4 sm:px-8 lg:px-12">
        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 lg:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group w-fit">
              <div className="relative w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 p-[1.5px] shadow-sm shadow-blue-500/20 group-hover:border-blue-400/50 transition-all shrink-0">
                <div className="w-full h-full bg-[#090b12] rounded-[10px] flex items-center justify-center p-1.5 overflow-hidden">
                  <img
                    src="/image.png"
                    alt="NetRoot AI"
                    className="w-full h-full object-contain filter drop-shadow-[0_0_6px_rgba(37,99,235,0.4)]"
                  />
                </div>
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white flex items-center">
                NetRoot&nbsp;<span className="text-blue-500">AI</span>&nbsp;
                <span className="text-slate-200 font-semibold text-base">ChatBix</span>
              </span>
            </Link>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              The unified AI workspace for multi-model chat, executive presentations, generative media, and drop-in developer APIs.
            </p>

            <a
              href="mailto:support@netrootai.com"
              className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-blue-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              <span>support@netrootai.com</span>
            </a>
          </div>

          <div className="md:col-span-7 lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Column 1: Product & Studios */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold mb-3.5">
                Product
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li>
                  <Link to="/chat" className="hover:text-white transition-colors">
                    Trial Chat
                  </Link>
                </li>
                <li>
                  <Link to="/video-studio" className="hover:text-white transition-colors">
                    Video Studio
                  </Link>
                </li>
                <li>
                  <Link to="/showcase/image" className="hover:text-white transition-colors">
                    Image Studio
                  </Link>
                </li>
                <li>
                  <Link to="/showcase/ppt" className="hover:text-white transition-colors">
                    PPT Studio
                  </Link>
                </li>
                <li>
                  <Link to="/showcase/workflow" className="hover:text-white transition-colors">
                    Workflow Studio
                  </Link>
                </li>
                <li>
                  <Link to="/showcase/maps" className="hover:text-white transition-colors">
                    Map Studio
                  </Link>
                </li>
                <li>
                  <Link to="/models" className="hover:text-white transition-colors">
                    Models Fleet (500+)
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Developers */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold mb-3.5">
                Developers
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li>
                  <Link to="/developers" className="hover:text-white transition-colors">
                    Developer API
                  </Link>
                </li>
                <li>
                  <Link to="/docs" className="hover:text-white transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link
                    to={user ? '/workspace?tab=keys' : '/developers'}
                    className="hover:text-white transition-colors"
                  >
                    API Keys &amp; Quotas
                  </Link>
                </li>
                <li>
                  <Link
                    to={user ? '/workspace?tab=guardrails' : '/developers'}
                    className="hover:text-white transition-colors"
                  >
                    PII Masking &amp; Safety
                  </Link>
                </li>
                <li>
                  <Link
                    to={user ? '/workspace?tab=byok' : '/developers'}
                    className="hover:text-white transition-colors"
                  >
                    BYOK Integration
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Company & Trust */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold mb-3.5">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400">
                <li>
                  <Link to="/pricing" className="hover:text-white transition-colors">
                    Pricing &amp; Wallet
                  </Link>
                </li>
                <li>
                  <Link to="/about-us" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/docs#privacy-architecture"
                    className="hover:text-white transition-colors"
                  >
                    Privacy &amp; Architecture
                  </Link>
                </li>
                <li>
                  <Link
                    to="/docs#account-security"
                    className="hover:text-white transition-colors"
                  >
                    Security Standards
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:support@netrootai.com"
                    className="hover:text-white transition-colors"
                  >
                    Enterprise Support
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div className="flex items-center gap-2">
            <span>© 2026 NetRoot AI ChatBix. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              15 Global Languages Supported
            </span>
            {user ? (
              <Link
                to="/dashboard"
                className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1 transition-colors"
              >
                <span>Open Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <Link
                to="/chat"
                className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1 transition-colors"
              >
                <span>Try Chat Free</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

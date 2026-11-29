import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ChevronRight, Search, ArrowLeft, Sparkles, Copy, Check, ThumbsUp, ThumbsDown } from 'lucide-react';
import { helpSections } from '../../data/helpSections';

const GROUPS = [...new Set(helpSections.map((s) => s.group))];

function CodeSnippet({ code }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative mt-4 rounded-xl border border-white/10 bg-[#0a0c14] overflow-hidden shadow-lg">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          <span className="ml-2 font-mono text-[11px] text-slate-400">Terminal / Code Preview</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono text-slate-400 hover:text-white hover:bg-white/10 transition-all"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
      <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed select-text">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function DocsPage() {
  const [search, setSearch] = useState('');
  const [activeSection, setActiveSection] = useState('introduction');
  const [feedbackGiven, setFeedbackGiven] = useState(null);
  const navigate = useNavigate();

  const query = search.trim().toLowerCase();
  const visibleSections = helpSections.filter(
    (s) =>
      s.title.toLowerCase().includes(query) ||
      s.summary.toLowerCase().includes(query) ||
      s.steps.some((step) => step.toLowerCase().includes(query))
  );

  const navigateTo = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // ScrollSpy: Automatically highlight current section in sidebar as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      const allTargets = ['introduction', ...helpSections.map((s) => s.id)];
      const scrollPos = window.scrollY + 140;

      for (let i = allTargets.length - 1; i >= 0; i--) {
        const id = allTargets[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#06070a] text-slate-100 pt-20 selection:bg-blue-600/30 selection:text-blue-200">
      <div className="grid min-h-[calc(100vh-5rem)] grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* ── Left Sidebar Navigation (Independent Scroll, No Cut-off) ── */}
        <aside className="hidden border-r border-white/[0.08] bg-[#090b12]/95 backdrop-blur-xl lg:flex lg:flex-col">
          <div className="sticky top-20 flex h-[calc(100vh-5rem)] flex-col px-4 py-5 min-h-0">
            {/* Search Box */}
            <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-slate-300 focus-within:border-blue-500/50 transition-colors shrink-0">
              <Search className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search documentation..."
                className="min-w-0 flex-1 bg-transparent text-xs text-white outline-none placeholder:text-slate-500 font-sans"
              />
            </label>

            {/* Navigation Groups with Smooth Independent Scroll */}
            <nav className="mt-5 space-y-6 overflow-y-auto pr-1 flex-1 min-h-0 pb-10 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
              {GROUPS.map((group) => {
                const groupSections = visibleSections.filter((s) => s.group === group);
                if (!groupSections.length) return null;
                return (
                  <div key={group}>
                    <h3 className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {group}
                    </h3>
                    <div className="space-y-1">
                      {groupSections.map((s) => {
                        const isActive = activeSection === s.id;
                        return (
                          <button
                            key={s.id}
                            onClick={() => navigateTo(s.id)}
                            className={`w-full rounded-lg px-3 py-2 text-left text-xs transition-all flex items-center justify-between ${
                              isActive
                                ? 'bg-blue-600/15 text-blue-300 border-l-2 border-blue-500 font-medium'
                                : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                            }`}
                          >
                            <span className="truncate">{s.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
              {visibleSections.length === 0 && (
                <p className="px-2 text-xs text-slate-500">No matching topics found.</p>
              )}
            </nav>

            {/* Bottom Back to Home Button (Guaranteed Visible) */}
            <div className="mt-auto border-t border-white/10 pt-3 shrink-0">
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-400 hover:text-blue-400 hover:bg-white/[0.05] rounded-xl transition-all w-full"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </button>
            </div>
          </div>
        </aside>

        {/* ── Main Documentation Content & Right TOC ── */}
        <div className="grid min-w-0 grid-cols-1 xl:grid-cols-[minmax(0,860px)_220px] xl:justify-center xl:gap-10">
          <main className="min-w-0 px-6 py-10 sm:px-10 lg:px-12 xl:px-6">
            {/* Breadcrumb Header */}
            <div className="mb-8 flex items-center gap-2 text-xs text-slate-400 font-mono">
              <BookOpen className="h-4 w-4 text-blue-400" />
              <span>NetRoot AI Docs</span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
              <span className="text-blue-300">Developer & Platform Guide</span>
            </div>

            {/* Introduction Hero Section */}
            <header id="introduction" className="scroll-mt-24 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-blue-500/30 text-[11px] font-semibold text-blue-300">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>NetRoot AI Official Architecture</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                NetRoot AI Platform Guide
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
                Enterprise generative intelligence platform: multi-model reasoning, autonomous plugin tools, 16:9 executive presentation generation, high-throughput developer inference APIs, and high-resolution studio media.
              </p>
              <div className="rounded-2xl border border-blue-500/25 bg-blue-950/20 p-4 text-xs leading-relaxed text-blue-200/90">
                <strong className="text-blue-300 font-semibold">Unified Compute Environment:</strong> All intelligence operations run across NetRoot AI's unified routing layer with encrypted API transport, workspace guardrails, and isolated user storage.
              </div>
            </header>

            {/* Quickstart Heading */}
            <section className="mt-12" aria-labelledby="quickstart-heading">
              <h2 id="quickstart-heading" className="mb-4 text-xl font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <span>Quickstart: Getting Started in 3 Steps</span>
              </h2>
              <ol className="list-decimal space-y-3 pl-6 text-sm text-slate-300 leading-relaxed font-normal">
                <li>Select a reasoning model and converse in the Chat Studio with real-time streaming and multimodal context.</li>
                <li>Design executive slide decks in Presentation Studio by describing your topic, then export directly to .pptx.</li>
                <li>Create developer API keys in Workspace to integrate low-latency inference into your Python or Node.js backends.</li>
              </ol>
            </section>

            <div className="my-10 border-t border-white/10" />

            {/* Dynamic 27 Sections */}
            <div className="space-y-16">
              {helpSections.slice(1).map((section, index) => {
                const prevSection = index > 0 ? helpSections[index - 1] : helpSections[0];
                const nextSection = index < helpSections.length - 2 ? helpSections[index + 2] : null;

                return (
                  <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                    <div className="text-[11px] font-mono uppercase text-blue-400 tracking-wider">
                      {section.group}
                    </div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">
                      {section.title}
                    </h2>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {section.summary}
                    </p>

                    {/* Step-by-step points */}
                    <ol className="list-decimal space-y-2.5 pl-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {section.steps.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ol>

                    {/* Code Snippet with 1-Click Copy */}
                    {section.code && <CodeSnippet code={section.code} />}

                    {/* Additional details callouts */}
                    {section.details?.map((detail, dIdx) => (
                      <div
                        key={dIdx}
                        className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-xs text-slate-300 leading-relaxed"
                      >
                        {detail}
                      </div>
                    ))}

                    {/* Action Route link if available */}
                    {section.route && (
                      <div className="pt-2">
                        <button
                          onClick={() => navigate(section.route)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <span>{section.routeLabel || 'Open in Studio'}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {/* Topic Navigation: Previous & Next */}
                    <div className="mt-8 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                      {prevSection && (
                        <button
                          onClick={() => navigateTo(prevSection.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium text-slate-400 hover:text-white rounded-lg hover:bg-white/[0.05] transition-all"
                        >
                          <ArrowLeft className="w-3 h-3" />
                          <span className="truncate max-w-[200px]">{prevSection.title}</span>
                        </button>
                      )}
                      {nextSection && (
                        <button
                          onClick={() => navigateTo(nextSection.id)}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium text-blue-400 hover:text-blue-300 rounded-lg hover:bg-blue-500/10 transition-all ml-auto"
                        >
                          <span className="truncate max-w-[200px]">{nextSection.title}</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>

                    {index < helpSections.length - 2 && <div className="mt-12 border-t border-white/10" />}
                  </section>
                );
              })}
            </div>

            {/* Clean Single-Line Docs Footer (NO Landing Marketing Footer) */}
            <footer className="mt-20 border-t border-white/10 pt-8 pb-12 text-xs text-slate-400 flex flex-wrap items-center justify-between gap-4 font-mono">
              <div className="flex items-center gap-2">
                <span>© {new Date().getFullYear()} NetRoot AI ChatBix.</span>
                <span>•</span>
                <span>Documentation & Inference Platform</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-500">Was this page helpful?</span>
                <button
                  onClick={() => setFeedbackGiven('up')}
                  className={`p-1.5 rounded-lg border transition-all ${
                    feedbackGiven === 'up'
                      ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400'
                      : 'border-white/10 hover:border-white/20 text-slate-400 hover:text-white'
                  }`}
                  aria-label="Helpful"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setFeedbackGiven('down')}
                  className={`p-1.5 rounded-lg border transition-all ${
                    feedbackGiven === 'down'
                      ? 'border-red-500/50 bg-red-500/10 text-red-400'
                      : 'border-white/10 hover:border-white/20 text-slate-400 hover:text-white'
                  }`}
                  aria-label="Not helpful"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </footer>
          </main>

          {/* ── Right "On This Page" Table of Contents with Active Glow ── */}
          <aside className="sticky top-24 hidden h-fit pt-6 xl:block" aria-label="On this page">
            <h4 className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
              On This Page
            </h4>
            <nav className="space-y-1 border-l border-white/10 max-h-[calc(100vh-10rem)] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10">
              {[{ id: 'quickstart-heading', title: 'Quickstart Guide' }, ...helpSections.map(({ id, title }) => ({ id, title }))].map(
                (item) => {
                  const isCurrent =
                    activeSection === item.id ||
                    (item.id === 'quickstart-heading' && activeSection === 'introduction');
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={`block w-full border-l-2 -ml-px px-3 py-1.5 text-left text-xs transition-all truncate ${
                        isCurrent
                          ? 'border-blue-500 text-blue-300 font-medium bg-blue-500/5'
                          : 'border-transparent text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                }
              )}
            </nav>
          </aside>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Sparkles,
  ArrowRight,
  Layers,
  Cpu,
  Zap,
  Play,
  RotateCcw,
  CheckCircle2,
  Sliders,
  Maximize2,
  Video,
  Music,
  Image as ImageIcon,
  Type,
  Split,
  ChevronRight,
  Copy,
  Check,
  Film,
  Compass,
  Download,
  ShieldCheck,
  Terminal,
  Clock,
  Settings,
  FolderOpen,
  Eye,
  RefreshCw
} from 'lucide-react';
import LoginGateModal from '../components/common/LoginGateModal';

// ─── Real Workflows from Codebase (Factual Node Chains) ────────────────────────
const SAMPLE_WORKFLOWS = [
  {
    id: 'ai-video-voiceover',
    title: 'Text-to-Video Reel + AI Voice Muxing',
    category: 'Multimodal Video Production',
    badge: 'Video + Audio Pipeline',
    runtimeEst: '~12.4s',
    primaryModel: 'alibaba/wan-3.0 + heygen/heygen-voice-1-turbo',
    description: 'Generates a 720p 16:9 cinematic video clip from text using Alibaba Wan 3.0, synthesizes natural narrator speech with HeyGen Voice TTS, and automatically muxes audio into video using FFmpeg.',
    nodes: [
      { id: 'n1', label: 'Prompt Enhancer', type: 'prompt_enhancer', cat: 'TEXT', color: '#f97316', icon: Type, status: 'ready', desc: 'Enriches input scene prompts with cinematic camera & lighting tags' },
      { id: 'n2', label: 'Text to Video', type: 'text_to_video', cat: 'VIDEO GENERATION', color: '#f43f5e', icon: Video, status: 'ready', desc: 'Alibaba Wan 3.0 • 720p • 16:9 • 6s duration' },
      { id: 'n3', label: 'Text to Speech', type: 'text_to_speech', cat: 'AUDIO', color: '#14b8a6', icon: Music, status: 'ready', desc: 'HeyGen Voice TTS • Voice: Cinematic Narrator • Speed: 1.0x' },
      { id: 'n4', label: 'Video + Voice Mux', type: 'video_audio_merge', cat: 'VIDEO EDITING', color: '#e11d48', icon: Film, status: 'ready', desc: 'FFmpeg lossless muxing of audio track onto video stream' },
      { id: 'n5', label: 'Video Output', type: 'video_output', cat: 'VIDEO OUTPUT', color: '#e11d48', icon: Download, status: 'ready', desc: 'Final MP4 asset ready for preview and library storage' },
    ],
    connections: [
      { from: 'n1', to: 'n2' },
      { from: 'n2', to: 'n4' },
      { from: 'n3', to: 'n4' },
      { from: 'n4', to: 'n5' },
    ],
    previewResult: {
      type: 'video',
      title: 'Cinematic Cyberpunk City Sunrise',
      specs: '1280×720 • 30fps • AAC 192kbps • 6.0s',
      thumbnail: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1200&q=80',
    }
  },
  {
    id: 'ecommerce-product-retouch',
    title: 'E-Commerce AI Retouch & Background Synthesis',
    category: 'Commercial Imagery',
    badge: 'FLUX-3 Diffusion Pipeline',
    runtimeEst: '~3.2s',
    primaryModel: 'black-forest-labs/flux-3-image-klein',
    description: 'Takes raw product photography, extracts foreground mask via AI, synthesizes a marble studio background with softbox rim lighting, and applies Canny edge preservation.',
    nodes: [
      { id: 'n1', label: 'Image Input', type: 'image_input', cat: 'IMAGE', color: '#10b981', icon: ImageIcon, status: 'ready', desc: 'Uploads raw product shot or captures via webcam' },
      { id: 'n2', label: 'AI Background Edit', type: 'ai_background_edit', cat: 'AI EDITING', color: '#6d28d9', icon: Sparkles, status: 'ready', desc: 'FLUX-3 Klein: "luxury marble podium, soft studio shadows"' },
      { id: 'n3', label: 'Auto Contrast', type: 'auto_contrast', cat: 'ADJUST', color: '#8b5cf6', icon: Sliders, status: 'ready', desc: 'Pillow AutoContrast with 1% pixel histogram cutoff' },
      { id: 'n4', label: 'Sharpen Image', type: 'sharpen', cat: 'FILTER', color: '#0ea5e9', icon: Zap, status: 'ready', desc: 'Unsharp mask factor 1.6x for crisp packaging typography' },
      { id: 'n5', label: 'Image Output', type: 'image_output', cat: 'IMAGE', color: '#f43f5e', icon: Download, status: 'ready', desc: 'PNG 95% quality lossless export' },
    ],
    connections: [
      { from: 'n1', to: 'n2' },
      { from: 'n2', to: 'n3' },
      { from: 'n3', to: 'n4' },
      { from: 'n4', to: 'n5' },
    ],
    previewResult: {
      type: 'image',
      title: 'Studio Luxury Perfume Bottle on Marble',
      specs: '2048×2048 • PNG • sRGB 24-bit',
      before: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80',
      after: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
    }
  },
  {
    id: 'multi-image-concept',
    title: 'Multi-Reference Asset Blending (2-to-1 Synthesis)',
    category: 'Creative Art Direction',
    badge: 'Seedream 5.5 Multi-Input',
    runtimeEst: '~4.8s',
    primaryModel: 'bytedance-seed/seedream-5.5',
    description: 'Blends composition from slot 1 with the color palette and textures of slot 2 to generate high-fidelity game assets and conceptual environments.',
    nodes: [
      { id: 'n1', label: 'Multiple Image Input', type: 'multiple_image_input', cat: 'IMAGE', color: '#059669', icon: Layers, status: 'ready', desc: 'Slot 1: Architecture wireframe • Slot 2: Organic foliage palette' },
      { id: 'n2', label: 'AI Multi-Image Edit', type: 'ai_multi_image_edit', cat: 'AI EDITING', color: '#a855f7', icon: Sparkles, status: 'ready', desc: 'ByteDance Seedream 5.5 multi-reference image conditioning' },
      { id: 'n3', label: 'Color Balance', type: 'color_balance', cat: 'ADJUST', color: '#8b5cf6', icon: Sliders, status: 'ready', desc: 'Red: 1.10, Green: 1.0, Blue: 0.95 tone warming' },
      { id: 'n4', label: 'Image Output', type: 'image_output', cat: 'IMAGE', color: '#f43f5e', icon: Download, status: 'ready', desc: 'Saved to library with persistent session metadata' },
    ],
    connections: [
      { from: 'n1', to: 'n2' },
      { from: 'n2', to: 'n3' },
      { from: 'n3', to: 'n4' },
    ],
    previewResult: {
      type: 'image',
      title: 'Solarpunk Bio-Architecture Concept',
      specs: '1024×1024 • WebP Lossless',
      before: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
      after: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    }
  }
];

// ─── Factual Node Specification Grid ───────────────────────────────────────────
const NODE_CATEGORIES = [
  {
    category: 'AI Generative & Inpainting',
    color: 'from-purple-500/20 to-purple-600/5 border-purple-500/30 text-purple-400',
    badge: 'OpenRouter & Groq Models',
    description: 'Direct frontier image diffusion and smart localized inpainting powered by Black Forest Labs & ByteDance.',
    nodes: [
      { name: 'AI Image Edit', model: 'flux-3-image-klein', desc: 'Full image re-imagination guided by natural language prompts' },
      { name: 'AI Background Edit', model: 'flux-3-image-klein', desc: 'Intelligent background replacement preserving subject contours' },
      { name: 'AI Object Replace', model: 'flux-3-image-klein', desc: 'Targeted inpainting to swap or eliminate specific foreground objects' },
      { name: 'AI Multi-Image Edit', model: 'seedream-5.5', desc: 'Synthesize across multiple input image references simultaneously' },
    ]
  },
  {
    category: 'Video Generation & Motion',
    color: 'from-rose-500/20 to-rose-600/5 border-rose-500/30 text-rose-400',
    badge: 'Wan 3.0 & Seedance 2.5',
    description: 'High temporal-consistency video generation from text or image keys with resolution up to 4K.',
    nodes: [
      { name: 'Text to Video', model: 'alibaba/wan-3.0', desc: 'Generate 2s to 30s clips across 16:9, 9:16, 1:1, 4:3, 21:9 ratios' },
      { name: 'Image to Video', model: 'alibaba/wan-3.0', desc: 'Animate static camera angles with atmospheric zooms and motion' },
      { name: 'Video from Script', model: 'wan-3.0-prime', desc: 'Multi-scene chronological video generation guided by textual scripts' },
      { name: 'Video + Voice Merge', model: 'FFmpeg Muxer', desc: 'Lossless audio muxing and timeline alignment for video outputs' },
    ]
  },
  {
    category: 'Audio & Speech Synthesis',
    color: 'from-teal-500/20 to-teal-600/5 border-teal-500/30 text-teal-400',
    badge: 'HeyGen Voice & Seed Audio',
    description: 'Studio-grade narration, sound design, and ambient musical scoring aligned with visual timestamps.',
    nodes: [
      { name: 'Text to Speech', model: 'heygen-voice-1-turbo', desc: 'Natural English Male (Bram), Female (Nadine), and Cinematic Narrator' },
      { name: 'Voiceover Timeline', model: 'heygen-voice-1-turbo', desc: 'Speed control from 0.5x to 2.0x with volume level envelope' },
      { name: 'Sound Effects Gen', model: 'seed-audio-1-0', desc: 'Generate cinematic whooshes, impacts, and mechanical textures' },
      { name: 'Background Music', model: 'seed-audio-1-0', desc: 'Ambient synthwave, orchestral underscores, and lo-fi soundscapes' },
    ]
  },
  {
    category: 'Image Transforms & Filters',
    color: 'from-blue-500/20 to-blue-600/5 border-blue-500/30 text-blue-400',
    badge: 'PIL & OpenCV Canny Engine',
    description: 'Deterministic mathematical adjustments, pixel manipulation, and computer vision filters.',
    nodes: [
      { name: 'Canny Edge Detection', model: 'OpenCV cv2.Canny', desc: 'Dual threshold edge extraction with customizable tint channels' },
      { name: 'Color Balance & Curves', model: 'Pillow ImageEnhance', desc: 'Independent RGB channel multiplier, brightness, contrast, and saturation' },
      { name: 'Gaussian Blur & Sharpen', model: 'ImageFilter', desc: 'Radius-controlled convolution matrices for depth of field and sharpness' },
      { name: 'Crop / Resize / Rotate', model: 'ImageOps Matrix', desc: 'Aspect ratio fitting, arbitrary rotation with expansion, and mirroring' },
    ]
  }
];

// ─── Real Engine Technical Benchmarks ──────────────────────────────────────────
const ENGINE_SPECS = [
  { label: 'DAG Execution Engine', val: 'Topological Sort', sub: 'Cycle detection & dependency validation before run' },
  { label: 'Video Export Limits', val: '480p to 4K', sub: 'Up to 30s clips with custom aspect ratios' },
  { label: 'Supported Nodes', val: '45+ Production Nodes', sub: 'Spanning Image, Video, Audio, and LLM Text' },
  { label: 'Local Persistence', val: 'Zero Data Loss', sub: 'Auto-saves canvas state to localStorage & SQLite/JSON' },
];

export default function WorkflowStudioPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeWorkflow, setActiveWorkflow] = useState(SAMPLE_WORKFLOWS[0]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [sliderPos, setSliderPos] = useState(50);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleLaunchStudio = () => {
    if (user) {
      navigate('/edit-studio');
    } else {
      setShowLoginModal(true);
    }
  };

  const handleRunSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setCompletedSteps([]);

    activeWorkflow.nodes.forEach((node, index) => {
      setTimeout(() => {
        setCompletedSteps(prev => [...prev, node.id]);
        if (index === activeWorkflow.nodes.length - 1) {
          setTimeout(() => setIsSimulating(false), 600);
        }
      }, (index + 1) * 700);
    });
  };

  const copySamplePrompt = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
      
      {/* ── BACKGROUND GLOW DECORATIONS ────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-15%] left-[20%] w-[700px] h-[700px] bg-gradient-to-br from-blue-600/12 via-indigo-600/8 to-transparent rounded-full blur-[140px]" />
        <div className="absolute top-[35%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-purple-600/10 via-pink-600/5 to-transparent rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[5%] w-[800px] h-[800px] bg-gradient-to-tr from-cyan-600/8 via-blue-900/10 to-transparent rounded-full blur-[160px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">

        {/* ── HERO SECTION ─────────────────────────────────────────────────── */}
        <div className="text-center max-w-3xl mx-auto pt-6 pb-12">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm shadow-blue-500/10 backdrop-blur-md">
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span>Multimodal Node Graph Architecture • Production Ready</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
            Visual AI Pipelines for{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
              Image, Video & Audio
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Chain frontier models together on an infinite node canvas. Combine <span className="text-white font-medium">FLUX-3</span> diffusion, <span className="text-white font-medium">Alibaba Wan 3.0</span> video generation, and <span className="text-white font-medium">HeyGen Voice TTS</span> into a single deterministic DAG workflow.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleLaunchStudio}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-xl shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Launch Workflow Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#interactive-demo"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200 font-semibold text-sm backdrop-blur transition-all"
            >
              <span>Explore Interactive Demo</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md">
            {ENGINE_SPECS.map((spec, i) => (
              <div key={i} className="text-left px-2">
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">{spec.label}</div>
                <div className="text-lg font-bold text-white mt-0.5">{spec.val}</div>
                <div className="text-[11px] text-slate-400 truncate mt-0.5">{spec.sub}</div>
              </div>
            ))}
          </div>

        </div>

        {/* ── INTERACTIVE WORKFLOW CANVAS SIMULATOR ────────────────────────── */}
        <section id="interactive-demo" className="mt-16 scroll-mt-20">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">
                <Zap className="w-3.5 h-3.5" />
                <span>Live Interactive Simulator</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Experience the Visual Node Graph</h2>
              <p className="text-sm text-slate-400 mt-1">Select a real production recipe below and test the topological execution pipeline.</p>
            </div>

            {/* Workflow Recipe Tabs */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-xl border border-white/10 bg-black/40 backdrop-blur">
              {SAMPLE_WORKFLOWS.map((wf) => (
                <button
                  key={wf.id}
                  onClick={() => {
                    setActiveWorkflow(wf);
                    setCompletedSteps([]);
                    setIsSimulating(false);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeWorkflow.id === wf.id
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {wf.title.split('+')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Visual Canvas Stage */}
          <div className="rounded-3xl border border-white/15 bg-[#0b0e17]/90 shadow-2xl backdrop-blur-xl overflow-hidden">
            
            {/* Stage Header */}
            <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    {activeWorkflow.title}
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300">
                      {activeWorkflow.badge}
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">Engine Model: {activeWorkflow.primaryModel}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleRunSimulation}
                  disabled={isSimulating}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md shadow-blue-500/20 disabled:opacity-50 transition-all"
                >
                  {isSimulating ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Executing DAG ({completedSteps.length}/{activeWorkflow.nodes.length})...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Simulate Workflow Run</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Interactive Node Graph Visualization */}
            <div className="p-6 md:p-8 relative min-h-[360px] flex items-center overflow-x-auto bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px]">
              
              <div className="flex items-center gap-4 md:gap-8 min-w-max mx-auto py-4">
                {activeWorkflow.nodes.map((node, index) => {
                  const NodeIcon = node.icon;
                  const isDone = completedSteps.includes(node.id);
                  const isCurrent = isSimulating && completedSteps.length === index;

                  return (
                    <React.Fragment key={node.id}>
                      {/* Node Card */}
                      <div
                        className={`w-64 rounded-2xl border transition-all duration-300 relative ${
                          isDone
                            ? 'border-emerald-500/60 bg-emerald-950/20 shadow-lg shadow-emerald-500/10'
                            : isCurrent
                            ? 'border-blue-400 bg-blue-950/30 shadow-xl shadow-blue-500/20 scale-105'
                            : 'border-white/10 bg-[#121624] hover:border-white/20'
                        }`}
                      >
                        {/* Top bar with category color */}
                        <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: node.color }} />
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{node.cat}</span>
                          </div>
                          {isDone ? (
                            <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400">
                              <CheckCircle2 className="w-3 h-3" /> Done
                            </span>
                          ) : isCurrent ? (
                            <span className="flex items-center gap-1 text-[10px] font-semibold text-blue-400">
                              <RefreshCw className="w-3 h-3 animate-spin" /> Running
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-400 font-mono">Ready</span>
                          )}
                        </div>

                        {/* Node Content */}
                        <div className="p-4">
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-white">
                              <NodeIcon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white leading-tight">{node.label}</div>
                              <div className="text-[11px] font-mono text-slate-400 truncate mt-0.5">{node.type}</div>
                            </div>
                          </div>
                          <p className="mt-2.5 text-[11px] text-slate-300 leading-snug line-clamp-2">{node.desc}</p>
                        </div>

                        {/* Input/Output Sockets */}
                        <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-slate-700 border-2 border-slate-900" />
                        <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-500 border-2 border-slate-900" />
                      </div>

                      {/* Connecting Animated Wire */}
                      {index < activeWorkflow.nodes.length - 1 && (
                        <div className="flex items-center px-1">
                          <div className={`h-1 w-8 md:w-12 rounded transition-colors duration-300 ${
                            isDone ? 'bg-emerald-500 shadow-sm shadow-emerald-400' : 'bg-slate-700'
                          }`} />
                          <ChevronRight className={`w-4 h-4 -ml-2 transition-colors duration-300 ${
                            isDone ? 'text-emerald-400' : 'text-slate-600'
                          }`} />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

            </div>

            {/* Result Preview Drawer */}
            <div className="p-6 border-t border-white/10 bg-black/40">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Workflow Target Output</div>
                  <div className="text-sm font-bold text-white mt-0.5">{activeWorkflow.previewResult.title}</div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">{activeWorkflow.previewResult.specs}</div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">Execution time: <strong className="text-emerald-400 font-mono">{activeWorkflow.runtimeEst}</strong></span>
                  <button
                    onClick={handleLaunchStudio}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/15 transition-all"
                  >
                    <span>Open in Full Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>

        </section>

        {/* ── DUAL-MODE SHOWCASE: SIMPLE VS WORKFLOW ───────────────────────── */}
        <section className="mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2">
              <Split className="w-3.5 h-3.5" />
              <span>Two Workspaces in One App</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white">Dual-Mode Creative Engine</h2>
            <p className="text-sm text-slate-400 mt-2">
              Start with the fast single-image editor using split curtain sliders, or switch anytime to the infinite node graph with one click.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Mode 1: Simple Studio Card with interactive curtain slider */}
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#101424] to-[#0a0d18] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    Mode A: Simple Editor
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Curtain Split Slider</span>
                </div>
                <h3 className="text-xl font-bold text-white">One-Shot AI Prompting & Retouch</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Natural language instructions like <em>"place on luxury marble podium with rim light"</em>. Features instant undo/redo, side-by-side comparison, and one-click "Send to Workflow" transition.
                </p>

                {/* Interactive Split View Slider Mockup */}
                <div className="mt-6 relative h-64 rounded-2xl overflow-hidden border border-white/15 select-none">
                  <img
                    src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80"
                    alt="AI Edit Result"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  
                  {/* Before Overlay with clip path */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80"
                      alt="Original Image"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold bg-black/70 text-white backdrop-blur">
                      Original Photo
                    </div>
                  </div>

                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold bg-blue-600 text-white shadow-md">
                    FLUX-3 Edited
                  </div>

                  {/* Slider Control Line */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_12px_rgba(255,255,255,0.7)]"
                    style={{ left: `${sliderPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-xl">
                      <Split className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Invisible Range Input for Draggability */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPos}
                    onChange={(e) => setSliderPos(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                    aria-label="Before after split slider"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-white/10">
                <span>Features: Split View • Side-by-Side • Webcam Ingest</span>
                <span className="text-blue-400 font-semibold cursor-pointer" onClick={handleLaunchStudio}>Open Simple Studio →</span>
              </div>
            </div>

            {/* Mode 2: Node Workflow Mode Card */}
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#141026] to-[#0c0919] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    Mode B: Workflow Canvas
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Bézier DAG Graph</span>
                </div>
                <h3 className="text-xl font-bold text-white">Full-Scale Node Orchestration</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Infinite panning (0.4x - 2.0x zoom), animated wire paths, automatic layout arrangement, intermediate node caching, and saved workflows library.
                </p>

                {/* Visual Representation of Workflow Studio Tools */}
                <div className="mt-6 p-4 rounded-2xl border border-white/10 bg-black/50 space-y-3 font-mono text-xs">
                  <div className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-slate-400">AI Workflow Generator</span>
                    <span className="text-emerald-400 font-bold">Text ➔ DAG JSON Compiler</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-slate-400">Multi-Slot Inputs</span>
                    <span className="text-cyan-400 font-bold">Up to 12 Reference Slots</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-slate-400">Video + Voice Muxing</span>
                    <span className="text-purple-400 font-bold">Lossless Subprocess Audio Merge</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-slate-400">Local Persistence</span>
                    <span className="text-blue-400 font-bold">Session & SQLite Saved Vault</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-white/10">
                <span>Features: Auto-Layout • Undo/Redo • Wire Deletion</span>
                <span className="text-purple-400 font-semibold cursor-pointer" onClick={handleLaunchStudio}>Open Node Canvas →</span>
              </div>
            </div>

          </div>
        </section>

        {/* ── FACTUAL NODE ECOSYSTEM BENTO GRID ───────────────────────────── */}
        <section className="mt-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">
              <Cpu className="w-3.5 h-3.5" />
              <span>Full Production Catalog</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">45+ Hardware-Accelerated Nodes</h2>
            <p className="text-sm text-slate-400 mt-2">
              Every node connects via standard typed I/O ports. Mix classical image processing with cutting-edge neural models seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NODE_CATEGORIES.map((cat, i) => (
              <div
                key={i}
                className="rounded-3xl border border-white/10 bg-[#0c101c]/80 p-6 sm:p-8 hover:border-white/20 transition-all backdrop-blur"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${cat.color}`}>
                    {cat.badge}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Typed Ports</span>
                </div>

                <h3 className="text-lg font-bold text-white">{cat.category}</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{cat.description}</p>

                <div className="mt-6 space-y-2.5">
                  {cat.nodes.map((node, j) => (
                    <div
                      key={j}
                      className="p-3 rounded-xl border border-white/5 bg-white/[0.02] flex items-start justify-between gap-3 hover:bg-white/[0.04] transition-colors"
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-200">{node.name}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{node.desc}</div>
                      </div>
                      <span className="text-[10px] font-mono shrink-0 px-2 py-0.5 rounded bg-black/40 text-slate-400 border border-white/5">
                        {node.model}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── AI WORKFLOW GENERATOR SPOTLIGHT ──────────────────────────────── */}
        <section className="mt-24 rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-950/40 via-indigo-950/20 to-purple-950/30 p-8 sm:p-12 relative overflow-hidden backdrop-blur-xl">
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-300 border border-blue-500/30 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Prompt-to-DAG Compilation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Describe Your Vision. Let AI Architect the Nodes.
            </h2>
            <p className="text-sm text-slate-300 mt-3 leading-relaxed">
              Don't want to wire nodes manually? Use our floating AI Workflow Generator powered by Llama-4 Scout and GPT-4.1. Simply type your goal in natural language, and the engine automatically places input nodes, generative models, filters, and audio muxers with clean Bézier routing.
            </p>

            <div className="mt-6 p-4 rounded-2xl border border-white/15 bg-black/60 font-mono text-xs text-slate-300">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-sans font-semibold mb-1">Example Prompt:</div>
              <p className="text-blue-200">
                "Create a text to video clip of an astronaut exploring a bioluminescent crystal cave at 720p, add an ambient synthwave background score, and narrate the discovery with a cinematic voiceover."
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={handleLaunchStudio}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 transition-all"
              >
                Try AI Workflow Generator
              </button>
            </div>
          </div>
        </section>

        {/* ── FAQ SECTION ──────────────────────────────────────────────────── */}
        <section className="mt-24 max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Frequently Asked Questions</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">Everything you need to know about NetRoot Workflow Studio.</p>
          </div>

          <div className="space-y-4">
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3 className="text-sm font-bold text-white">What models power the video and image generation?</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                We connect directly to high-throughput OpenRouter models: Black Forest Labs FLUX-3 Klein, ByteDance Seedream 5.5, Alibaba Wan 3.0 & Wan 3.0 Prime (Video), HeyGen Video 1, ByteDance Seedance 2.5, and HeyGen Voice 1 Turbo for speech.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3 className="text-sm font-bold text-white">Can I save my custom workflows and reuse them later?</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Yes. The Studio includes a Saved Workflows system (`/api/saved-workflows`) where you can name and persist your node networks. You can reload them with all node parameters intact or browse our pre-built workflow templates anytime.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3 className="text-sm font-bold text-white">How does audio and video synchronization work?</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                The `Video + Voice` node runs a native FFmpeg muxer on the server backend, accepting video frames from Wan 3.0 or video inputs and an audio stream from HeyGen TTS or Seed Audio to output a unified MP4 asset.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
              <h3 className="text-sm font-bold text-white">Do I need a high-end local GPU to run these workflows?</h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                No. All compute executes on cloud cluster GPUs and the dedicated FastAPI backend (`backend.py`). You only need a modern web browser to pan, zoom, and wire the canvas.
              </p>
            </div>
          </div>
        </section>

        {/* ── BOTTOM CTA BANNER ─────────────────────────────────────────────── */}
        <section className="mt-28 text-center py-16 px-6 rounded-3xl border border-white/10 bg-gradient-to-b from-blue-900/20 to-black/60 relative overflow-hidden backdrop-blur-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Start Building Autonomous AI Pipelines</h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto mt-3">
            Say goodbye to jumping between 5 different tools for images, videos, audio, and scripts. Everything lives on one visual canvas.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={handleLaunchStudio}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-xl shadow-blue-500/25 transition-all"
            >
              Launch Studio Now
            </button>
            <Link
              to="/models"
              className="px-6 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-slate-200 font-semibold text-sm transition-all"
            >
              View Model Fleet
            </Link>
          </div>
        </section>

      </div>

      {showLoginModal && <LoginGateModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />}
    </div>
  );
}

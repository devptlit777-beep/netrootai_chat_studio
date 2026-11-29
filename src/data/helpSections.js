export const helpSections = [
  {
    id: "introduction",
    title: "Introduction & Architecture",
    group: "Get started",
    summary: "Welcome to NetRoot AI Chat Studio — an enterprise generative AI workspace and high-throughput inference ecosystem.",
    steps: [
      "Access unified multi-model intelligence across text, multimodal vision, coding, presentation design, and image generation.",
      "Navigate seamlessly using the left navigation rail between Chat Home, Conversation Threads, Document Vault, Autonomous Plugins, Image Studio, Presentation Studio, and Workspace.",
      "All requests run through NetRoot AI's distributed low-latency compute cluster with end-to-end encryption and real-time streaming token delivery.",
    ],
    details: [
      "NetRoot AI Studio operates with zero third-party branding, delivering an enterprise-ready environment tailored for developers, creators, and teams.",
    ],
  },
  {
    id: "getting-started",
    title: "Getting Started & Onboarding",
    group: "Get started",
    summary: "Create your account, configure your initial workspace, and start your first conversation in under a minute.",
    route: "/dashboard",
    routeLabel: "Launch Studio",
    steps: [
      "Sign in with your email or Google OAuth to automatically provision your personal workspace and default token allocation.",
      "New accounts automatically start on the Free tier with daily token refreshes and instant access to core reasoning models.",
      "Customize your user persona and language preferences in Settings to set your default chat experience.",
      "Select any available model from the composer selector and send your first prompt.",
    ],
  },
  {
    id: "trial-chat",
    title: "Guest Trial Chat Sandbox",
    group: "Get started",
    summary: "Test NetRoot AI models instantly without signing up using 7 complimentary guest sandbox prompts.",
    route: "/chat",
    routeLabel: "Try Chat Free",
    steps: [
      "Open the Trial Chat Sandbox from the landing page or top navigation without creating an account.",
      "Switch between curated free sandbox models directly from the composer model selector.",
      "Ask coding, architecture, strategy, or general Q&A questions with full Markdown and syntax-highlighted responses.",
      "Sign up anytime to unlock 500+ models, file uploads, Presentation Studio, and persistent conversation history.",
    ],
  },
  {
    id: "interface-navigation",
    title: "Interface & Navigation Rail",
    group: "Get started",
    summary: "Master the studio layout, workspace switching, responsive panels, and dark/light themes.",
    steps: [
      "Left Navigation Rail: Quickly switch between Home (Chat), AI Models & Compare, Developer Workspace, Plugins, Image Studio, Edit Studio, Presentation Studio, and Maps.",
      "Top Bar: Monitor active model status, token consumption counters, theme switcher, and workspace settings.",
      "Responsive Layout: Collapse sidebars on smaller screens or expand for split-screen document and slide previews.",
      "Theme Toggle: Switch between Ultra-Dark mode and High-Contrast Light mode anytime using the theme button.",
    ],
  },
  {
    id: "chat-workspace",
    title: "Chat Workspace & Model Selection",
    group: "Core Studio",
    summary: "Switch between frontier reasoning models, ultra-fast stream engines, and multimodal vision models in real time.",
    route: "/dashboard",
    routeLabel: "Open Chat Composer",
    steps: [
      "Open the model dropdown above the message composer to browse available models categorized by speed, reasoning depth, and vision capabilities.",
      "Free tier includes essential general-purpose models with 50,000 daily tokens and zero credit requirements.",
      "Pro plan unlocks frontier flagship models with up to 200,000 daily compute tokens and dedicated high-priority queuing.",
      "Switch models mid-conversation whenever you need deeper reasoning, code generation, or rapid synthesis.",
    ],
    details: [
      "Every model query streams tokens over Server-Sent Events (SSE) with millisecond-level time-to-first-token (TTFT).",
    ],
  },
  {
    id: "multi-turn-context",
    title: "Multi-Turn Context & Dynamic Memory",
    group: "Core Studio",
    summary: "How NetRoot AI preserves conversation context, code snippets, and instructions across conversational turns.",
    steps: [
      "NetRoot AI maintains multi-turn history with full message preservation, ensuring instructions and code blocks are never truncated.",
      "Natural language mirroring automatically responds in your exact language, dialect, or colloquial style without unsolicited translation.",
      "Adaptive context windows automatically preserve your last 10 conversational turns while keeping token overhead light.",
      "Edit or regenerate any prior response to explore alternative reasoning branches without losing your original discussion.",
    ],
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering & System Personas",
    group: "Core Studio",
    summary: "Techniques for crafting effective system instructions, structured outputs, and role-specific workflows.",
    steps: [
      "Be specific with your output requirements: specify Markdown tables, JSON schemas, executive summaries, or code boilerplate.",
      "Use Workspace Presets to assign custom system prompts that automatically apply to every new thread in that workspace.",
      "Include constraints such as 'respond in bullet points' or 'provide line-by-line code annotations' for precise responses.",
      "For complex analytical tasks, ask the model to 'think step by step' before presenting the final answer.",
    ],
  },
  {
    id: "multimodal-attachments",
    title: "File Attachments & Multimodal Vision",
    group: "Core Studio",
    summary: "Upload images, PDFs, CSVs, and code files directly into conversations for multimodal analysis.",
    route: "/dashboard",
    routeLabel: "Go to Composer",
    steps: [
      "Click the paperclip attachment icon or drag and drop files directly onto the chat composer.",
      "Upload images (PNG, JPEG, WebP) for visual inspection, diagram explanation, handwriting transcription, or OCR.",
      "Upload documents (PDF, TXT, Markdown, CSV) to extract data, generate summaries, or execute comparative audits.",
      "Multimodal models process image inputs natively, while text-based documents are parsed and vectorized for semantic recall.",
    ],
  },
  {
    id: "files-vault",
    title: "Document Vault & Storage Management",
    group: "Core Studio",
    summary: "Upload, categorize, preview, and manage persistent documents in your personal encrypted cloud vault.",
    route: "/dashboard",
    routeLabel: "Open Studio",
    steps: [
      "Attach or upload documents directly in the Chat Workspace to view file size, type badges, and live document previews.",
      "Click any attached document card to open the in-app Document Preview Modal for PDFs, DOCX, code, and text files.",
      "Images can be opened in an interactive full-screen Lightbox viewer.",
      "All files are stored in enterprise-grade encrypted object storage with secure time-limited access URLs.",
    ],
  },
  {
    id: "models-fleet",
    title: "Models Fleet (500+) & Model Compare",
    group: "Core Studio",
    summary: "Explore 500+ frontier models across Chat, Vision, Coding, Image, Video, Audio, and RAG Embeddings with side-by-side comparison.",
    route: "/app/models",
    routeLabel: "Explore Models Fleet",
    steps: [
      "Open AI Models & Compare from the navigation rail to browse the live catalog of 500+ models.",
      "Filter by category: Chat, Vision, Coding, Image Generation, Video Generation, Audio, or Embeddings & Vectors [RAG].",
      "Inspect per-million token pricing, per-image/video generation cost, context window size, and multimodal capabilities.",
      "Select multiple models to compare latency, pricing, and specs side-by-side before routing your prompts.",
    ],
  },
  {
    id: "presentation-studio",
    title: "Presentation Studio (16:9 Decks)",
    group: "Creative Studios",
    summary: "Generate complete, beautifully themed 16:9 slide presentations with editable layouts, AI outlines, and PPTX export.",
    route: "/ppt-studio",
    routeLabel: "Open Presentation Studio",
    steps: [
      "Enter a presentation topic, select your desired slide count, and choose an aesthetic color theme.",
      "Optionally generate an interactive Outline first to customize slide titles, reorder topics, or insert custom sections.",
      "Use the interactive Slide Editor to refine headlines, body paragraphs, and icon metrics directly on the canvas.",
      "Export your completed deck directly as a native Microsoft PowerPoint (.pptx) file or present full-screen in your browser.",
    ],
    details: [
      "Decks feature responsive 16:9 widescreen geometry, modern typography, and structured content hierarchies ready for executive briefings.",
    ],
  },
  {
    id: "image-studio",
    title: "Image Studio (AI Image Generation)",
    group: "Creative Studios",
    summary: "Generate studio-grade imagery across multiple flagship image models with customizable aspect ratios and visual aesthetics.",
    route: "/image-studio",
    routeLabel: "Open Image Studio",
    steps: [
      "Navigate to Image Studio and enter a detailed prompt describing your desired visual composition.",
      "Choose your aspect ratio: 1:1 (Square), 16:9 (Landscape widescreen), 9:16 (Portrait stories), or 4:3.",
      "Select artistic styling presets including Photorealistic, Cinematic, Cyberpunk, 3D Render, Anime, or Minimalist.",
      "Download high-resolution PNG renders directly to your workstation or manage your creations in your persistent gallery.",
    ],
  },
  {
    id: "video-studio",
    title: "Video Studio (AI Video Generation)",
    group: "Creative Studios",
    summary: "Create cinema-grade AI videos from text prompts or reference images with customizable aspect ratios and motion controls.",
    route: "/video-studio",
    routeLabel: "Open Video Studio",
    steps: [
      "Open Video Studio and describe the scene, camera movement, lighting, and visual mood in detail.",
      "Choose between Text-to-Video or Image-to-Video generation using flagship video synthesis models.",
      "Select your target aspect ratio (16:9 widescreen, 9:16 vertical reels, or 1:1) and duration.",
      "Preview rendered clips directly in the browser and download MP4 exports for production use.",
    ],
  },
  {
    id: "edit-studio",
    title: "AI Workflow Edit Studio",
    group: "Creative Studios",
    summary: "Chain multi-step AI transformations, visual edits, and content pipelines inside a unified workflow canvas.",
    route: "/edit-studio",
    routeLabel: "Open Edit Studio",
    steps: [
      "Launch AI Workflow Edit Studio from the left navigation rail to build repeatable creative or content workflows.",
      "Combine prompt refinement, image/media generation, and formatting stages in sequence.",
      "Iterate on individual workflow steps without regenerating the entire pipeline from scratch.",
      "Export final outputs directly into your workspace or presentations.",
    ],
  },
  {
    id: "plugins-tools",
    title: "Autonomous Plugins & Live Tools",
    group: "Advanced AI & RAG",
    summary: "Empower the assistant with real-time web search, calculation engines, document parsing, and external API connectors.",
    route: "/plugins",
    routeLabel: "Explore Plugins",
    steps: [
      "Open Plugins from the left rail to view available autonomous tools and integrations.",
      "Enable Web Search for real-time live data, market news, and verified source citations.",
      "Enable Mathematical Calculator, PDF.js Deep Search, or JSON/YAML formatters for precise technical workflows.",
      "Enterprise plugins (Slack, GitHub, Linear) allow secure token-based queries directly inside your chat threads.",
    ],
  },
  {
    id: "knowledge-presets",
    title: "Custom Knowledge Presets & Workspaces",
    group: "Advanced AI & RAG",
    summary: "Create distinct workspaces with isolated system instructions, model whitelists, and custom knowledge contexts.",
    route: "/workspace?tab=presets",
    routeLabel: "Manage Presets",
    steps: [
      "Create purpose-built Presets (e.g. 'Senior Python Architect', 'Legal Compliance Auditor', 'Marketing Copywriter').",
      "Assign custom system prompts that automatically govern all conversations initialized under that preset.",
      "Link specific workspace document libraries to restrict assistant knowledge to relevant organizational data.",
      "Switch active presets instantly from the workspace selector on the chat dashboard.",
    ],
  },
  {
    id: "rag-search",
    title: "RAG & Vectorized Semantic Search",
    group: "Advanced AI & RAG",
    summary: "How NetRoot AI uses vector embeddings and similarity matching to index and recall document knowledge.",
    steps: [
      "When documents or conversations are indexed, text is partitioned into semantically rich vector chunks.",
      "NetRoot AI queries vector indices with high-precision cosine similarity (≥70% semantic threshold) to eliminate irrelevant noise.",
      "Recalled knowledge chunks are injected into the reasoning context alongside authentic source citations.",
      "Click any citation pill in the response to inspect the exact source document, slide number, or page origin.",
    ],
  },
  {
    id: "interactive-maps",
    title: "Interactive Maps & Geospatial Intelligence",
    group: "Advanced AI & RAG",
    summary: "Explore locations, routes, and geospatial insights with live interactive maps embedded directly in your workspace.",
    route: "/maps",
    routeLabel: "Open Maps",
    steps: [
      "Open Maps from the navigation rail or trigger location queries directly inside the Chat Workspace.",
      "Inspect interactive markers, regional breakdowns, and coordinates rendered on the live MapCanvas.",
      "Combine geospatial context with AI reasoning for market analysis, logistics, or travel planning.",
    ],
  },
  {
    id: "threads-history",
    title: "Threads, History & Session Management",
    group: "Core Studio",
    summary: "Search, organize, pin, export, and manage your complete conversation archives.",
    route: "/dashboard",
    routeLabel: "Open Chat History",
    steps: [
      "Use the left Chat History drawer in the Dashboard to browse all active and past sessions grouped by Today, Yesterday, and Earlier.",
      "Use real-time search to instantly filter past discussions by title or key query terms.",
      "Pin important conversations to the top, rename threads, or delete finished sessions.",
      "Export conversations to clean Markdown or PDF/PowerPoint for external sharing.",
    ],
  },
  {
    id: "api-keys",
    title: "Developer API Keys & Authentication",
    group: "Developer & API",
    summary: "Generate and manage programmatic API keys to integrate NetRoot AI inference into external applications.",
    route: "/workspace?tab=keys",
    routeLabel: "Manage API Keys",
    steps: [
      "Navigate to Workspace → API Keys and select 'Create New Secret Key'.",
      "Assign a descriptive name (e.g. 'Production Backend', 'Staging Worker') and copy the secret key immediately.",
      "Secret keys are shown once for security; store them securely in your application environment variables.",
      "Authenticate requests by passing the key in the HTTP Authorization header: `Bearer nr_live_...`.",
    ],
    code: `curl https://netrootai.tech/api/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_NETROOT_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model": "openai/gpt-oss-20b", "messages": [{"role": "user", "content": "Hello NetRoot AI!"}], "stream": false}'`,
  },
  {
    id: "api-reference",
    title: "NetRoot AI Inference API Reference",
    group: "Developer & API",
    summary: "OpenAI-compatible REST API endpoints for chat completions, streaming SSE responses, embeddings, and model listings.",
    steps: [
      "Chat Completions: `POST /api/v1/chat/completions` supports standard JSON responses and streaming Server-Sent Events (`stream: true`).",
      "Embeddings: `POST /api/v1/embeddings` generates dense vector embeddings for RAG and semantic search.",
      "Model Catalog: `GET /api/models` lists all available inference engines, context lengths, and token pricing rates.",
      "Pass `model`, `messages` (array of `{role, content}`), and optional `stream` in your JSON request body.",
    ],
    code: `// Sample JSON response from /api/v1/chat/completions
{
  "id": "chatcmpl-netroot",
  "model": "openai/gpt-oss-20b",
  "choices": [
    {
      "index": 0,
      "message": { "role": "assistant", "content": "NetRoot AI inference completed successfully." },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 42,
    "completion_tokens": 128,
    "total_tokens": 170
  }
}`,
  },
  {
    id: "sdk-quickstart",
    title: "Python & Node.js SDK Quickstart",
    group: "Developer & API",
    summary: "Official code snippets for integrating NetRoot AI chat and streaming into Python and JavaScript projects.",
    steps: [
      "Integrate NetRoot AI into any Node.js, Next.js, Python, or FastAPI application using the OpenAI SDK or standard HTTP clients.",
      "Set your API key in environment variables: `NETROOT_API_KEY=nr_live_...`.",
      "Stream responses chunk-by-chunk using async iterators or read standard JSON outputs.",
      "All requests benefit from automatic load balancing, retry logic, and zero-downtime failover.",
    ],
    code: `# Python SDK Example (Async Streaming)
import httpx, asyncio

async def main():
    headers = {"Authorization": "Bearer YOUR_NETROOT_API_KEY"}
    payload = {
        "model": "openai/gpt-oss-20b",
        "messages": [{"role": "user", "content": "Write a quicksort function in Python."}],
        "stream": True
    }
    async with httpx.AsyncClient() as client:
        async with client.stream("POST", "https://netrootai.tech/api/v1/chat/completions", json=payload, headers=headers) as resp:
            async for chunk in resp.aiter_lines():
                if chunk.startswith("data: "):
                    print(chunk[6:], end="", flush=True)

asyncio.run(main())`,
  },
  {
    id: "embeddings-api",
    title: "Embeddings & Vector Search API",
    group: "Developer & API",
    summary: "Generate dense vector embeddings for RAG pipelines, semantic search, and clustering using OpenAI-compatible endpoints.",
    route: "/developers",
    routeLabel: "View API Docs",
    steps: [
      "Send POST requests to `/api/v1/embeddings` with your `nr_live_...` API key in the Authorization header.",
      "Choose from 39+ dedicated embedding models listed under the Embeddings & Vectors [RAG] category in Models Fleet.",
      "Pass either a single string or an array of strings in the `input` field to receive normalized float vectors.",
    ],
    code: `curl https://netrootai.tech/api/v1/embeddings \\
  -H "Authorization: Bearer YOUR_NETROOT_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"model": "openai/text-embedding-3-small", "input": "NetRoot AI unified inference gateway"}'`,
  },
  {
    id: "byok-keys",
    title: "BYOK (Bring Your Own Key) Integration",
    group: "Developer & API",
    summary: "Connect your own upstream provider API keys in Developer Workspace for zero-markup passthrough routing.",
    route: "/workspace?tab=byok",
    routeLabel: "Configure BYOK",
    steps: [
      "Navigate to Developer Workspace → BYOK Integration.",
      "Add your encrypted provider API key for supported inference backends.",
      "Enable BYOK routing to automatically use your own quota while retaining NetRoot AI guardrails, telemetry, and unified SDK compatibility.",
    ],
  },
  {
    id: "guardrails-safety",
    title: "Enterprise Guardrails & PII Masking",
    group: "Security & Quotas",
    summary: "Automated privacy filtering, sensitive data redaction, and prompt injection defenses.",
    route: "/workspace?tab=guardrails",
    routeLabel: "Configure Guardrails",
    steps: [
      "Enable PII (Personally Identifiable Information) masking to redact credit card numbers, phone numbers, and SSNs before inference.",
      "Configure Content Moderation filters to block toxic prompts or restrict model outputs to strict organizational standards.",
      "Set up Prompt Injection Defenses to prevent jailbreaking or malicious system prompt leaks.",
      "Review flagged requests and audit logs in Workspace → Guardrails.",
    ],
  },
  {
    id: "workspace-telemetry",
    title: "Workspace Quotas & Usage Analytics",
    group: "Security & Quotas",
    summary: "Monitor prompt/completion token consumption, response latency, and daily budget limits in real time.",
    route: "/workspace?tab=analytics",
    routeLabel: "Open Telemetry Dashboard",
    steps: [
      "Access real-time telemetry graphs displaying daily token burn rates, peak inference hours, and average response latency.",
      "View per-model breakdowns to analyze which reasoning models drive your team's computational usage.",
      "Set daily token threshold warnings to prevent unexpected overages across shared workspaces.",
      "Export telemetry data to CSV for corporate accounting and department cost allocation.",
    ],
  },
  {
    id: "pricing-billing",
    title: "Transparent Pricing & Compute Token Billing",
    group: "Billing & Plans",
    summary: "Clear, transparent pricing structure: Free tier vs Pro Subscription, and pay-as-you-go model compute rates.",
    route: "/workspace?tab=billing",
    routeLabel: "View Subscription Plans",
    steps: [
      "Free Plan: $0/month. 50,000 daily compute tokens, core reasoning models, and standard community support.",
      "Pro Plan (Monthly): $20/month. 200,000 daily tokens, 500+ frontier flagship models, multi-model image generation credits, and $10 free wallet credits.",
      "Pro Plan (Quarterly): $60 for 3 months. All Pro features with continuous uninterrupted priority queue access.",
      "Token billing is 100% transparent: compute costs reflect pure model token consumption with zero hidden charges.",
    ],
    details: [
      "Subscribers can top up their wallet balance anytime for on-demand pay-as-you-go usage beyond daily plan allowances.",
    ],
  },
  {
    id: "wallet-billing",
    title: "Wallet Credits, Auto-Renewal & Invoices",
    group: "Billing & Plans",
    summary: "Manage prepaid wallet balances, Stripe payment methods, auto-renewal settings, and billing statements.",
    route: "/workspace?tab=billing",
    routeLabel: "Open Wallet & Billing",
    steps: [
      "Prepaid Wallet: Add funds anytime ($5, $10, $25, $50) via secure Stripe checkout to power high-volume or specialized model calls.",
      "Auto-Renewal: Pro subscriptions automatically renew at the end of each billing cycle with seamless credit continuity.",
      "Invoices & Receipts: Download official PDF invoices with tax breakdown directly from the Stripe customer portal.",
      "Cancel Anytime: Cancel subscriptions with one click in Workspace → Billing without losing access until your current period ends.",
    ],
  },
  {
    id: "account-security",
    title: "Account Security & MFA",
    group: "Security & Quotas",
    summary: "Protect your workspace with Multi-Factor Authentication, password controls, and session management.",
    route: "/settings",
    routeLabel: "Open Account Settings",
    steps: [
      "Update your profile credentials, phone number, and organization association under Settings → Profile.",
      "Enable Multi-Factor Authentication (MFA) via authenticator app (TOTP) for enhanced account security.",
      "View active browser sessions and terminate remote logins with a single click.",
    ],
  },
  {
    id: "multilingual",
    title: "Global Localization & 15 Languages",
    group: "Get started",
    summary: "Full interface localization and natural language processing across 15 international languages and RTL scripts.",
    route: "/settings",
    routeLabel: "Open Language Settings",
    steps: [
      "Choose from 15 supported interface languages including English, Spanish, French, German, Hindi, Gujarati, Arabic, and Japanese.",
      "Full Right-to-Left (RTL) layout support automatically activates for Arabic, Urdu, and Hebrew.",
      "The AI naturally understands and mirrors all regional languages, dialects, and Romanized scripts (e.g. Gujlish, Hinglish) effortlessly.",
      "Your interface language choice is saved locally to your device and synchronizes across all your studio sessions.",
    ],
  },
  {
    id: "keyboard-shortcuts",
    title: "Keyboard Shortcuts & Power Workflows",
    group: "Get started",
    summary: "Accelerate your productivity with native keyboard shortcuts for chat navigation and editor operations.",
    steps: [
      "Send Message: Press Enter (or Cmd/Ctrl + Enter depending on your multiline composer configuration).",
      "New Line: Press Shift + Enter to insert a newline without submitting your prompt.",
      "Quick Navigation: Use the left navigation rail and collapsible Chat History drawer to switch studios or threads.",
    ],
  },
  {
    id: "troubleshooting",
    title: "Error Handling, Rate Limits & Failover",
    group: "Developer & API",
    summary: "Understand system status codes, automated retry mechanisms, and rate limit best practices.",
    steps: [
      "Rate Limits (HTTP 429): If a free model reaches temporary capacity, NetRoot AI automatically retries or routes to an equivalent backup model.",
      "Outage Prevention: NetRoot AI features seamless automatic failover across distributed inference nodes to ensure uninterrupted uptime.",
      "Context Length (HTTP 400): If an uploaded file or prompt exceeds a model's context ceiling, shorten the prompt or select a higher-context model.",
      "Insufficient Balance (HTTP 402): Paid models require active wallet balance; top up your wallet in Workspace → Billing to continue.",
    ],
  },
  {
    id: "faq",
    title: "Frequently Asked Questions (FAQ)",
    group: "Support",
    summary: "Quick answers to common questions regarding models, data privacy, billing, and studio capabilities.",
    steps: [
      "Q: Who can see my saved conversations and uploaded files?\nA: Your threads, uploaded documents, and workspace API keys are scoped strictly to your authenticated account with isolated database access.",
      "Q: Can I use NetRoot AI for commercial software?\nA: Yes. All outputs generated by NetRoot AI can be used freely for commercial applications, codebases, and client deliverables.",
      "Q: How does the daily token quota refresh?\nA: Daily tokens refresh automatically every 24 hours at 00:00 UTC based on your active subscription tier.",
      "Q: What happens if my daily tokens run out?\nA: You can continue using free models, switch to pay-as-you-go wallet credits, or wait for the midnight UTC token refresh.",
    ],
  },
  {
    id: "privacy-architecture",
    title: "Privacy, Data Retention & Enterprise Architecture",
    group: "Security & Quotas",
    summary: "Detailed overview of NetRoot AI's security safeguards, encryption standards, and compliance architecture.",
    steps: [
      "Data in Transit: All API traffic and WebSocket/SSE streams are encrypted using TLS 1.3 with forward secrecy.",
      "Data at Rest: Document vault files, vector embeddings, and database records are protected with encrypted cloud storage and row-level isolation.",
      "PII Guardrails: Optional Workspace Guardrails mask sensitive tokens (emails, phone numbers, card numbers) before prompts leave your workspace.",
    ],
    details: [
      "For enterprise dedicated instances, VPC peering, or custom on-premise deployments, contact NetRoot AI enterprise support.",
    ],
  },
];

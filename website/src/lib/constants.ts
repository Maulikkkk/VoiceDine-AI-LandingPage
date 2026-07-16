export const DEMO_URL =
  import.meta.env.VITE_DEMO_URL || "https://voicedine-ai.streamlit.app/";

export const GITHUB_URL =
  import.meta.env.VITE_GITHUB_URL ||
  "https://github.com/Maulikkkk/VoiceDine-AI";

export const LINKEDIN_URL =
  import.meta.env.VITE_LINKEDIN_URL ||
  "https://www.linkedin.com/in/maulikg29/";

export const EMAIL =
  import.meta.env.VITE_EMAIL || "maulik.g29@gmail.com";

export const NAV_LINKS = [
  { label: "Problem", href: "#problem" },
  { label: "Solution", href: "#solution" },
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Demo", href: "#demo" },
  { label: "GitHub", href: GITHUB_URL, external: true },
] as const;

export const FEATURES = [
  {
    icon: "Mic",
    title: "Voice Ordering",
    description:
      "Customers speak naturally into the browser mic—no tapping through long menus.",
  },
  {
    icon: "MessagesSquare",
    title: "AI Conversation",
    description:
      "LangGraph + Gemini keep multi-turn context so orders feel like a real conversation.",
  },
  {
    icon: "Sparkles",
    title: "Smart Menu Recognition",
    description:
      "Menu-aware normalization corrects messy speech so the right items get ordered.",
  },
  {
    icon: "ShoppingCart",
    title: "Instant Order Management",
    description:
      "Add, update, remove, and confirm items in real time against a live order cart.",
  },
  {
    icon: "Volume2",
    title: "Natural AI Voice Responses",
    description:
      "The browser speaks replies aloud so the loop stays fully voice-to-voice.",
  },
  {
    icon: "Zap",
    title: "Fast & Lightweight",
    description:
      "Speech stays in the browser. The backend focuses on reasoning, menu logic, and orders.",
  },
] as const;

export const FLOW_STEPS = [
  { icon: "User", title: "Customer Speaks", detail: "Browser microphone" },
  {
    icon: "AudioLines",
    title: "Browser Speech Recognition",
    detail: "Web Speech API",
  },
  {
    icon: "WandSparkles",
    title: "Transcript Normalization",
    detail: "Menu-aware cleanup",
  },
  { icon: "Server", title: "FastAPI", detail: "Backend API" },
  {
    icon: "Bot",
    title: "LangGraph + Gemini",
    detail: "Intent & conversation",
  },
  { icon: "Database", title: "SQLite", detail: "Menu & order state" },
  {
    icon: "Volume2",
    title: "Browser SpeechSynthesis",
    detail: "Spoken AI reply",
  },
] as const;

export const TECH_STACK = [
  { layer: "Frontend", items: ["Streamlit"] },
  { layer: "Backend", items: ["FastAPI"] },
  { layer: "LLM", items: ["Gemini Flash"] },
  { layer: "Framework", items: ["LangGraph", "LangChain"] },
  { layer: "Database", items: ["SQLite"] },
  { layer: "Deployment", items: ["Streamlit Cloud", "Render"] },
] as const;

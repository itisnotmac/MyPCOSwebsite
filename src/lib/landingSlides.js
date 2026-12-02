/**
 * Slideshow content for the landing page. Each slide pairs one photo with the
 * idea it shows, so the copy and the picture always agree.
 */
const IMG = "https://media.base44.com/images/public/6ac9b5b9a688a88ef9e625e2";

export const LANDING_SLIDES = [
  {
    eyebrow: "Welcome to MyPCOS",
    title: "PCOS answers, and women who get it",
    body: "Dr. Tinc Anne is an AI expert devoted entirely to PCOS. Around her is a community that has been exactly where you are.",
    image: `${IMG}/4927df820dbb30b5af8ff525a7c833c6_875534177_1796016857220423.jpg`,
    primary: { label: "Join free", to: "/register" },
    secondary: { label: "How it works", to: "/faq" },
  },
  {
    eyebrow: "Ask Dr. Tinc Anne",
    title: "An expert in your corner, at any hour",
    body: "Symptoms, cycles, nutrition, fertility, mood. Ask anything, as often as you like, and get a warm, accurate, on-topic answer.",
    image: `${IMG}/14e977832fbf1dd0a3dee5055a6c9138_Screenshot_20261202-125025.png`,
    primary: { label: "Ask the Oracle - it's free", to: "/register" },
    secondary: { label: "What she can answer", to: "/faq" },
  },
  {
    eyebrow: "You're not alone",
    title: "Some days are heavy. You don't carry them alone.",
    body: "Live chat, honest questions and answers, and friendships with women walking the same road. No judgment, no explaining yourself from scratch.",
    image: `${IMG}/546c8e403a7c75301b5a69846a9ee084_162915549_1796017229580330.jpg`,
    primary: { label: "Join the community", to: "/register" },
    secondary: { label: "About MyPCOS", to: "/about" },
  },
  {
    eyebrow: "Everyday wins",
    title: "Small steps still count",
    body: "What to eat, how to move, what your cycle is telling you. Plain-language answers you can actually use tomorrow morning.",
    image: `${IMG}/51db0abad6d4481c2cc2cd8e292501c4_504057365_1796018974565193.jpg`,
    primary: { label: "Ask the Oracle", to: "/register" },
    secondary: { label: "Sign in", to: "/login" },
  },
  {
    eyebrow: "Real conversations",
    title: "Real questions. Real answers.",
    body: "A searchable Q&A forum and a live chat room where members swap what actually helped, and earn badges for showing up for each other.",
    image: `${IMG}/246b7adc8c1d9fa3d2283f56809ff351_818315450_1796021946031573.jpg`,
    primary: { label: "Join free", to: "/register" },
    secondary: { label: "Read the FAQ", to: "/faq" },
  },
  {
    eyebrow: "Start here",
    title: "Your PCOS, finally understood.",
    body: "Create a free account and begin with one question. Educational support only, never a replacement for your own clinician.",
    image: `${IMG}/2373bf0afc4c9acbb9c266f5c54c09a4_Screenshot_20261202-125102.png`,
    primary: { label: "Join free", to: "/register" },
    secondary: { label: "Sign in", to: "/login" },
  },
];

export const LANDING_LINKS = [
  { to: "/", label: "Home", end: true, hideOnMobile: true },
  { to: "/oracle", label: "Oracle" },
  { to: "/community", label: "Community" },
  { to: "/faq", label: "FAQ" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact", hideOnMobile: true },
];

export const LANDING_FOOTER_LINKS = [
  { to: "/about", label: "About" },
  { to: "/terms", label: "Terms" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
  { to: "/report", label: "Report" },
];
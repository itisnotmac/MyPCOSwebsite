import { MASCOT_URL } from "@/lib/constants";

/**
 * Slideshow content for the landing page. Swap `image` for the photo you want
 * behind each slide; leave it empty to use the branded gradient instead.
 */
export const LANDING_SLIDES = [
  {
    eyebrow: "Meet Dr. Tinc Anne",
    title: "An AI expert devoted entirely to PCOS",
    body: "Ask anything about symptoms, cycles, nutrition, fertility or mood. Warm, accurate, on-topic answers, any hour of the day.",
    image: MASCOT_URL,
    primary: { label: "Ask the Oracle - it's free", to: "/register" },
    secondary: { label: "How it works", to: "/faq" },
  },
  {
    eyebrow: "You're not alone",
    title: "A community that actually gets it",
    body: "Live chat, real questions and answers, and friendships with women walking the same road. Share what helps, and hear what helps them.",
    image: "",
    primary: { label: "Join free", to: "/register" },
    secondary: { label: "Sign in", to: "/login" },
  },
];

export const LANDING_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/oracle", label: "Oracle" },
  { to: "/community", label: "Community" },
  { to: "/faq", label: "FAQ" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export const LANDING_FOOTER_LINKS = [
  { to: "/about", label: "About" },
  { to: "/terms", label: "Terms" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
  { to: "/report", label: "Report" },
];
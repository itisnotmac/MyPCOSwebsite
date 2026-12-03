import { HeartPulse, Sparkles, Shield, Users } from "lucide-react";
import { Image } from "@/components/ui/image";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Seo from "@/components/Seo";

const HERO_IMAGE =
  "https://media.base44.com/images/public/6ac9b5b9a688a88ef9e625e2/4927df820dbb30b5af8ff525a7c833c6_875534177_1796016857220423.jpg";
const COMMUNITY_IMAGE =
  "https://media.base44.com/images/public/6ac9b5b9a688a88ef9e625e2/546c8e403a7c75301b5a69846a9ee084_162915549_1796017229580330.jpg";
const ORACLE_IMAGE =
  "https://media.base44.com/images/public/6ac9b5b9a688a88ef9e625e2/14e977832fbf1dd0a3dee5055a6c9138_Screenshot_20261202-125025.png";

const OFFERINGS = [
  {
    title: "Dr. Tinc Anne, your PCOS Oracle",
    desc: "An AI expert devoted entirely to Polycystic Ovary Syndrome. Ask about symptoms, types, nutrition, fertility, or mental health — by text or by voice, any time.",
  },
  {
    title: "A community that gets it",
    desc: "A searchable Q&A forum for the questions you'd rather not sit with alone, plus a live chat room to talk things through in real time.",
  },
  {
    title: "Friends and a private inbox",
    desc: "Find women on a similar path, send a friend request, and keep the conversation going one-on-one.",
  },
  {
    title: "Badges for showing up",
    desc: "Earn badges as you ask, answer, and support others — small milestones that make participation feel good.",
  },
];

const VALUES = [
  {
    icon: Sparkles,
    title: "Knowledge you can trust",
    desc: "Clear, plain-language information about PCOS — and an AI guide who stays on topic and points you to your clinician when it matters.",
  },
  {
    icon: Users,
    title: "Community, not isolation",
    desc: "PCOS can feel lonely. Here you'll find women who understand — to ask, answer, befriend, and walk alongside you.",
  },
  {
    icon: Shield,
    title: "Safe and moderated",
    desc: "A supportive, kind space. Harmful content is reported and reviewed so the community stays a soft place to land.",
  },
];

export default function About() {
  return (
    <div>
      <Seo
        title="About MyPCOS - PCOS Answers, Community & Support"
        description="What MyPCOS offers: Dr. Tinc Anne, an AI expert devoted to PCOS, a moderated community with Q&A and live chat, friendships, and a private inbox."
      />

      <PageHero
        eyebrow="About us"
        title="About MyPCOS"
        description="Part expert guide, part community — one calm place for everything PCOS."
        image={HERO_IMAGE}
      />

      <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Intro */}
        <section className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="type-body text-muted-foreground">
              MyPCOS is a supportive home for women navigating Polycystic Ovary Syndrome — part
              expert guide, part community. PCOS is complicated, under-discussed, and different for
              everyone, so we built one place that covers both the information you need and the
              people who understand what it's like.
            </p>
            <p className="type-body mt-4 text-muted-foreground">
              Whether you're newly diagnosed, years into your journey, or supporting someone you
              love, you're welcome here.
            </p>
          </div>
          <div className="mx-auto w-56 shrink-0 overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-md md:w-64">
            <Image
              src={COMMUNITY_IMAGE}
              alt="Women supporting each other through their PCOS journeys"
              className="aspect-[4/5] w-full object-cover"
              fittingType="fill"
            />
          </div>
        </section>

        {/* Offerings */}
        <section className="mt-12">
          <h2 className="type-section">Here's what you'll find inside</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {OFFERINGS.map((o) => (
              <div key={o.title} className="rounded-3xl border border-border bg-card p-6">
                <h3 className="type-card">{o.title}</h3>
                <p className="type-body mt-2 text-muted-foreground">{o.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dr. Tinc Anne */}
        <section className="mt-12 overflow-hidden rounded-3xl border border-border bg-card">
          <div className="grid md:grid-cols-[1.1fr_0.9fr]">
            <div className="p-7 sm:p-9">
              <div className="flex items-center gap-2">
                <HeartPulse className="h-5 w-5 text-primary" />
                <h2 className="type-section">Meet Dr. Tinc Anne</h2>
              </div>
              <p className="type-body mt-4 text-muted-foreground">
                Dr. Tinc Anne is the heart of MyPCOS — an anthropomorphic tin-can doctor with a warm,
                doctorly voice and a passion for all things PCOS. Ask her anything about symptoms,
                nutrition, fertility, mental health, and life with PCOS, and she'll answer with clarity
                and care. Ask her about something else, and she'll gently bring you back to PCOS —
                that's her one focus.
              </p>
              <p className="type-body mt-4 text-muted-foreground">
                She's an educational companion, not a licensed physician. Whenever a question touches on
                diagnosis or treatment, she'll remind you to lean on a real clinician — because the best
                guidance pairs good information with real medical care.
              </p>
            </div>
            <div className="relative min-h-[260px]">
              <Image
                src={ORACLE_IMAGE}
                alt="A conversation with Dr. Tinc Anne"
                fittingType="fill"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mt-12">
          <h2 className="type-section">What we stand for</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="rounded-3xl border border-border bg-card p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="type-card mt-4">{v.title}</h3>
                <p className="type-body mt-2 text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <p className="type-body text-muted-foreground">
            MyPCOS is built and maintained by a small, independent team who care about women's
            health and compassionate, accessible information. We're not a clinic or a pharmaceutical
            company — just people who believe everyone navigating PCOS deserves clear answers and a
            kind community.
          </p>
        </section>

        <div className="mt-12">
          <DisclaimerBanner />
        </div>
      </div>

      <CtaBand />
    </div>
  );
}
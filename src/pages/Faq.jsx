import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import Seo from "@/components/Seo";

const HERO_IMAGE =
  "https://media.base44.com/images/public/6ac9b5b9a688a88ef9e625e2/246b7adc8c1d9fa3d2283f56809ff351_818315450_1796021946031573.jpg";

const FAQS = [
  {
    q: "What is PCOS?",
    a: "Polycystic Ovary Syndrome (PCOS) is a common hormonal condition affecting people with ovaries, often involving irregular periods, elevated androgens, and polycystic ovaries. It frequently comes with insulin resistance and can affect fertility, skin, hair, weight, and mood. It's a spectrum — it looks different for everyone.",
  },
  {
    q: "How is PCOS diagnosed?",
    a: "PCOS is usually diagnosed using the Rotterdam criteria, which looks at three factors: irregular or absent periods, signs of high androgens (like excess hair, acne, or blood-test levels), and polycystic ovaries on ultrasound. You need two of the three, with other conditions ruled out. A clinician — often an endocrinologist or gynecologist — makes the diagnosis.",
  },
  {
    q: "What are the common types of PCOS?",
    a: "PCOS is often grouped into types based on the main driver: insulin-resistant (the most common), post-pill (appearing after stopping hormonal birth control), adrenal (stress-driven, with elevated DHEA-S), and inflammatory. Many people have overlapping features. Dr. Tinc Anne can explain each in more detail.",
  },
  {
    q: "Can PCOS be 'cured'?",
    a: "There's no cure that eliminates PCOS entirely, but it can be managed very effectively. Many people see major improvements in symptoms through a combination of nutrition, movement, stress management, and — when appropriate — medication. Management is personal, and what works best depends on your type and goals.",
  },
  {
    q: "What can Dr. Tinc Anne help with?",
    a: "Anything related to PCOS: symptoms, types, diagnosis, nutrition, supplements, medications, fertility, pregnancy, insulin resistance, weight, skin and hair, cycles, and mental health — plus emotional support. She politely declines questions unrelated to PCOS so the conversation stays focused and useful.",
  },
];

export default function Faq() {
  return (
    <div>
      <Seo
        title="PCOS FAQ - Common Questions About Symptoms, Diet & Fertility | MyPCOS"
        description="Answers to the most common PCOS questions: diagnosis, nutrition, fertility, hair loss, insulin resistance, and more."
      />

      <PageHero
        eyebrow="Questions"
        title="Frequently asked questions"
        description="Find out everything you want to know about PCOS from the PCOS Oracle."
        image={HERO_IMAGE}
      />

      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-2xl border border-border bg-card px-5 data-[state=open]:shadow-sm [&:not(:first-child)]:mt-3"
            >
              <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="type-body text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-10">
          <DisclaimerBanner />
        </div>
      </div>

      <CtaBand />
    </div>
  );
}
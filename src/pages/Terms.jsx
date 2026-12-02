import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import { BRAND_NAME } from "@/lib/constants";

const HERO_IMAGE =
  "https://media.base44.com/images/public/6ac9b5b9a688a88ef9e625e2/2373bf0afc4c9acbb9c266f5c54c09a4_Screenshot_20261202-125102.png";

const SECTIONS = [
  {
    title: "Educational use only",
    body: "MyPCOS, including Dr. Tinc Anne and everything she shares, provides general PCOS education and peer support. It is not medical advice, diagnosis, or treatment, and it does not replace care from a qualified clinician. Always speak with your own healthcare provider before changing medications, supplements, or treatment.",
  },
  {
    title: "Your account",
    body: "You are responsible for the accuracy of the information on your account and for keeping your login details private. You must be at least 16 years old to create an account.",
  },
  {
    title: "Community conduct",
    body: "Be kind. Harassment, hate speech, spam, impersonation, sharing someone else's private information, and promoting unproven cures are not allowed. We may remove content or suspend accounts that break these rules.",
  },
  {
    title: "Content you post",
    body: "You keep ownership of what you write, and you give MyPCOS permission to display it inside the app so other members can read and reply. Please avoid posting information that could identify you, such as your full name, address, or medical records.",
  },
  {
    title: "Reporting problems",
    body: "If you see content or behaviour that breaks these rules, use the Report link in the footer or the flag button on the post itself. Reports go to our moderation team.",
  },
  {
    title: "Changes",
    body: "We may update these terms as the app grows. When we make a meaningful change we will note it in the app, and continuing to use MyPCOS means you accept the updated terms.",
  },
];

export default function Terms() {
  return (
    <div>
      <Seo
        title={`Terms of Use | ${BRAND_NAME}`}
        description="The terms that apply when you use MyPCOS, including our educational-only disclaimer, community rules, and reporting process."
      />

      <PageHero
        eyebrow="Legal"
        title="Terms of use"
        description={`These terms apply whenever you use ${BRAND_NAME}. By browsing the site or creating an account, you agree to them.`}
        image={HERO_IMAGE}
      />

      <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-4 sm:grid-cols-2">
          {SECTIONS.map((section) => (
            <section key={section.title} className="rounded-3xl border border-border bg-card p-6">
              <h2 className="type-card">{section.title}</h2>
              <p className="type-body mt-2 text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>

        <p className="type-body mt-8 text-muted-foreground">
          Questions about these terms?{" "}
          <Link to="/contact" className="font-medium text-primary hover:underline">
            Contact us
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
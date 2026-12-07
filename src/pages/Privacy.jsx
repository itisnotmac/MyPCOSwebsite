import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import { BRAND_NAME } from "@/lib/constants";

const HERO_IMAGE =
  "https://media.base44.com/images/public/6ac9b5b9a688a88ef9e625e2/51db0abad6d4481c2cc2cd8e292501c4_504057365_1796018974565193.jpg";

const SECTIONS = [
  {
    title: "What we collect",
    body: "Your email address and password when you create an account, the profile details you choose to add (display name, photo, bio, interests, location), the messages you post in the community or send privately, and the conversations you have with Dr. Tinc Anne.",
  },
  {
    title: "How we use it",
    body: "To sign you in, show your posts and profile to other members, deliver your private messages, keep Dr. Tinc Anne's replies in context, and keep the community safe through moderation.",
  },
  {
    title: "Health information",
    body: "Please do not post medical records, test results, or anything that identifies you. What you share in the Oracle and the community is stored so you can return to it, so treat it as something other people may read.",
  },
  {
    title: "Who can see it",
    body: "Your Oracle conversations are private to your account. Community posts, questions, answers, and your profile are visible to signed-in members. We do not sell your data.",
  },
  {
    title: "Your choices",
    body: "You can edit your profile at any time, clear your Oracle history from the chat, and ask us to delete your account and its data by getting in touch.",
  },
  {
    title: "Keeping it safe",
    body: "We use trusted service providers to run the app and store data securely, and we limit access to what each provider needs. No online service can promise perfect security, so choose a strong, unique password.",
  },
  {
    title: "Cookies and browser storage",
    body: "We use a small amount of browser storage to keep you signed in and to remember your settings between visits. These are needed for the app to work, so they cannot be switched off while you are signed in. We do not use cookies to build advertising profiles or sell your browsing data. Clearing your browser's cookies and site data will sign you out and reset your saved preferences.",
  },
];

export default function Privacy() {
  return (
    <div>
      <Seo
        title={`Privacy Policy | ${BRAND_NAME}`}
        description="How MyPCOS handles your account details, community posts, private messages, and Oracle conversations."
      />

      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        description={`This page explains what ${BRAND_NAME} collects, why, and the choices you have.`}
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
          Want your data removed or have a privacy question?{" "}
          <Link to="/contact" className="font-medium text-primary hover:underline">
            Contact us
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
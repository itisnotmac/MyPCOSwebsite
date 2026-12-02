import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { BRAND_NAME } from "@/lib/constants";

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
];

export default function Privacy() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <Seo
        title={`Privacy Policy | ${BRAND_NAME}`}
        description="How MyPCOS handles your account details, community posts, private messages, and Oracle conversations."
      />
      <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        Privacy <span className="text-primary">policy</span>
      </h1>
      <p className="mt-4 leading-relaxed text-muted-foreground">
        This page explains what {BRAND_NAME} collects, why, and the choices you have.
      </p>

      <div className="mt-8 space-y-5">
        {SECTIONS.map((section) => (
          <section key={section.title} className="rounded-3xl border border-border bg-card p-6 sm:p-7">
            <h2 className="font-display text-lg font-semibold">{section.title}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{section.body}</p>
          </section>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        Want your data removed or have a privacy question? <Link to="/contact" className="font-medium text-primary hover:underline">Contact us</Link>.
      </p>
    </div>
  );
}
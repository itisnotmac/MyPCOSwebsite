import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import Seo from "@/components/Seo";

export default function ReportAbuse() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    location: "",
    details: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    setForm((f) => ({
      ...f,
      name: f.name || user.full_name || "",
      email: f.email || user.email || "",
    }));
  }, [user]);

  const update = (key) => (event) => setForm((f) => ({ ...f, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    if (sending) return;
    setError("");
    setSending(true);
    try {
      const message = [
        "ABUSE REPORT",
        `Reporting: ${form.subject}`,
        `Where it happened: ${form.location || "Not specified"}`,
        "",
        "What happened:",
        form.details,
      ].join("\n");
      const res = await base44.functions.invoke("submitContact", {
        name: form.name,
        email: form.email,
        message,
      });
      if (res.status >= 400) {
        throw new Error(res.data?.error || "Something went wrong.");
      }
      setSent(true);
    } catch (err) {
      setError(err.message || "Could not send your report. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <Seo
        title="Report abuse | MyPCOS"
        description="Report harassment, spam, or unsafe content from another member. Reports go straight to the MyPCOS moderation team."
      />

      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Report <span className="text-primary">abuse</span>
          </h1>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            If another member is harassing you, sharing private information, spamming, or posting
            something unsafe, tell us here. Reports go directly to our moderation team.
          </p>
        </div>
      </div>

      <section className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-8">
        {sent ? (
          <div className="flex flex-col items-center py-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold">Report received</h2>
            <p className="mt-2 max-w-sm text-muted-foreground">
              Thank you for telling us. Our moderators will review it and follow up by email if we
              need more detail.
            </p>
            <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
              Send another report
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Your name</Label>
                <Input id="name" value={form.name} onChange={update("name")} required maxLength={100} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Your email</Label>
                <Input id="email" type="email" value={form.email} onChange={update("email")} required maxLength={150} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Who or what are you reporting?</Label>
              <Input
                id="subject"
                value={form.subject}
                onChange={update("subject")}
                placeholder="Member's display name, or a link to the post"
                required
                maxLength={200}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Where did it happen? (optional)</Label>
              <Input
                id="location"
                value={form.location}
                onChange={update("location")}
                placeholder="Live chat, a question thread, a private message..."
                maxLength={200}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="details">What happened?</Label>
              <Textarea
                id="details"
                value={form.details}
                onChange={update("details")}
                placeholder="Share as much detail as you're comfortable with. Screenshots aren't needed."
                required
                maxLength={4000}
                rows={6}
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <div className="flex items-start gap-2 rounded-2xl bg-muted px-4 py-3 text-xs text-muted-foreground">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <p>
                If you or someone else is in immediate danger, contact your local emergency services
                first. This form is not monitored around the clock.
              </p>
            </div>
            <Button type="submit" disabled={sending}>
              {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldAlert className="h-4 w-4" />}
              {sending ? "Sending report..." : "Send report"}
            </Button>
          </form>
        )}
      </section>
    </div>
  );
}
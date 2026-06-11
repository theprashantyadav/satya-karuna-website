import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, HandHeart, IndianRupee, Sparkles, Users } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: "Join Foundation — ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ" },
      { name: "description", content: "Become a member at ₹200/month. Contribute more voluntarily. Volunteer your time and skills." },
      { property: "og:title", content: "Join ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ Foundation" },
      { property: "og:description", content: "Join hundreds of changemakers across India." },
    ],
    links: [{ rel: "canonical", href: "/join" }],
  }),
  component: JoinPage,
});

const BENEFITS = [
  "Be part of a transparent, member-led NGO",
  "Receive monthly impact reports of where your contribution went",
  "Invite to all community events, drives, and field visits",
  "Recognition certificate and member ID",
  "Tax receipt for donations (when eligible)",
  "Volunteer leadership opportunities",
];

function JoinPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", mobile: "", email: "", city: "", occupation: "", message: "" });

  return (
    <>
      <section className="pt-16 pb-6 bg-[var(--gradient-soft)]">
        <div className="container-page">
          <Reveal>
            <span className="chip">Join Us</span>
            <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl">
              Become a <span className="text-gradient">Changemaker</span>
            </h1>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
              Just ₹200 a month is all it takes. Bring your time, your skills, or your network — we welcome all of it.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid lg:grid-cols-2 gap-10">
          <div>
            <Reveal className="card-soft p-7">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-primary/10 p-5">
                  <div className="flex items-center gap-2 text-primary"><IndianRupee className="h-5 w-5" /><span className="text-3xl font-extrabold">200</span></div>
                  <div className="text-sm text-muted-foreground mt-1">Monthly contribution</div>
                </div>
                <div className="rounded-2xl bg-secondary/10 p-5">
                  <div className="flex items-center gap-2 text-secondary"><Sparkles className="h-5 w-5" /><span className="text-xl font-bold">+ Voluntary</span></div>
                  <div className="text-sm text-muted-foreground mt-1">Members may contribute more anytime</div>
                </div>
              </div>
              <h2 className="mt-7 text-2xl font-bold">Benefits of joining</h2>
              <ul className="mt-4 space-y-2.5">
                {BENEFITS.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="card-soft p-7 mt-6">
              <div className="flex items-center gap-2 chip"><Users className="h-3.5 w-3.5" /> Volunteer</div>
              <h3 className="mt-3 text-xl font-bold">Or volunteer your time</h3>
              <p className="mt-2 text-muted-foreground">
                Prefer to give time over money? Volunteer for events, content, fundraising, or on-ground work. Tell us how you'd like to help in the form.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.05} className="card-soft p-7 md:p-9">
            {submitted ? (
              <div className="rounded-2xl bg-secondary/10 border border-secondary/30 p-8 text-center">
                <Sparkles className="h-10 w-10 text-secondary mx-auto" />
                <h3 className="mt-3 text-2xl font-bold">स्वागत है! Welcome.</h3>
                <p className="mt-2 text-muted-foreground">Our team will reach out within 24 hours to onboard you.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="space-y-4"
              >
                <div className="chip"><HandHeart className="h-3.5 w-3.5" /> Membership Form</div>
                <h2 className="text-2xl font-bold">Tell us about yourself</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
                  <Field label="Mobile" type="tel" value={form.mobile} onChange={(v) => setForm({ ...form, mobile: v })} required />
                  <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
                  <Field label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} required />
                </div>
                <Field label="Occupation" value={form.occupation} onChange={(v) => setForm({ ...form, occupation: v })} />
                <Field label="How would you like to contribute? (Optional)" textarea value={form.message} onChange={(v) => setForm({ ...form, message: v })} />
                <button type="submit" className="btn-primary w-full justify-center !py-3.5">
                  <HandHeart className="h-4 w-4" /> Join Foundation
                </button>
                <p className="text-xs text-muted-foreground text-center">By joining you agree to be contacted by our team via phone or WhatsApp.</p>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({ label, value, onChange, type = "text", required, textarea }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; textarea?: boolean }) {
  const base = "w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition";
  return (
    <label className="block">
      <span className="block text-sm font-medium text-foreground mb-1.5">{label}{required && <span className="text-primary"> *</span>}</span>
      {textarea ? (
        <textarea required={required} value={value} onChange={(e) => onChange(e.target.value)} rows={3} className={base} />
      ) : (
        <input required={required} type={type} value={value} onChange={(e) => onChange(e.target.value)} className={base} />
      )}
    </label>
  );
}

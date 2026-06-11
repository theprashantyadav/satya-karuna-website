import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Instagram, Facebook, Send, Sparkles } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ Foundation" },
      {
        name: "description",
        content: "Reach out via WhatsApp, phone, or email. We'd love to hear from you.",
      },
      { property: "og:title", content: "Contact us" },
      { property: "og:description", content: "We're listening." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <>
      <section className="pt-16 pb-6 bg-[var(--gradient-soft)]">
        <div className="container-page">
          <Reveal>
            <span className="chip">Contact</span>
            <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight">
              Let's <span className="text-gradient">talk</span>
            </h1>
            <p className="mt-3 text-muted-foreground text-lg max-w-2xl">
              Have a question, an idea, or someone who needs help? Reach out — we read every
              message.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid lg:grid-cols-3 gap-6">
          <Reveal className="card-soft p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Phone className="h-5 w-5" />
            </span>

            <h3 className="mt-4 font-bold">Call us</h3>
            <p className="text-muted-foreground text-sm mt-1">Mon–Sat, 10am–7pm</p>

            <div className="mt-3 space-y-1 font-semibold text-primary">
              <a href="tel:+917414836516" className="block">
                +91 7414836516
              </a>
              <a href="tel:+917062319127" className="block">
                +91 7062319127
              </a>
              <a href="tel:+919828740131" className="block">
                +91 9828740131
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="card-soft p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/15 text-secondary">
              <Mail className="h-5 w-5" />
            </span>

            <h3 className="mt-4 font-bold">Email</h3>
            <p className="text-muted-foreground text-sm mt-1">We reply within 24 hours</p>

            <a
              href="mailto:satyakarunasevatrust@gmail.com"
              className="mt-3 inline-block font-semibold text-secondary break-all"
            >
              satyakarunasevatrust@gmail.com
            </a>
          </Reveal>

          <Reveal delay={0.1} className="card-soft p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/30 text-accent-foreground">
              <MapPin className="h-5 w-5" />
            </span>

            <h3 className="mt-4 font-bold">Visit</h3>
            <p className="text-muted-foreground text-sm mt-1">India · Pan-India network</p>

            <span className="mt-3 inline-block font-semibold">Headquartered in Bharat 🇮🇳</span>
          </Reveal>
        </div>

        <div className="container-page mt-10 grid lg:grid-cols-2 gap-6">
          <Reveal className="card-soft p-7 md:p-9">
            {sent ? (
              <div className="text-center py-10">
                <Sparkles className="h-10 w-10 text-secondary mx-auto" />
                <h3 className="mt-3 text-2xl font-bold">Message received</h3>
                <p className="text-muted-foreground mt-1">We'll get back to you shortly.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <h2 className="text-2xl font-bold">Send a message</h2>

                <Field
                  label="Name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  required
                />

                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  required
                />

                <Field
                  label="Message"
                  textarea
                  value={form.message}
                  onChange={(v) => setForm({ ...form, message: v })}
                  required
                />

                <button type="submit" className="btn-primary w-full justify-center !py-3.5">
                  <Send className="h-4 w-4" />
                  Send
                </button>
              </form>
            )}
          </Reveal>

          <div className="space-y-6">
            <Reveal className="card-soft overflow-hidden">
              <iframe
                title="Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=68.0%2C8.0%2C97.0%2C36.0&layer=mapnik"
                className="w-full h-72 md:h-80"
                loading="lazy"
              />
            </Reveal>

            <Reveal delay={0.05} className="card-soft p-6">
              <h3 className="font-bold">Follow & message</h3>

              <p className="text-sm text-muted-foreground mt-1">
                We're most active on WhatsApp and Instagram.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="https://wa.me/917414836516"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-secondary text-secondary-foreground font-semibold hover:brightness-105"
                >
                  <Phone className="h-4 w-4" />
                  WhatsApp
                </a>

                <a
                  href="https://www.instagram.com/satya_karuna_seva"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-border font-semibold hover:text-primary hover:border-primary"
                >
                  <Instagram className="h-4 w-4" />
                  Instagram
                </a>

                <a
                  href="https://www.facebook.com/share/1KttuFF9RH/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-border font-semibold hover:text-primary hover:border-primary"
                >
                  <Facebook className="h-4 w-4" />
                  Facebook
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <a
        href="https://wa.me/917414836516"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-secondary text-secondary-foreground shadow-[var(--shadow-warm)] inline-flex items-center justify-center hover:scale-110 transition"
      >
        <Phone className="h-6 w-6" />
      </a>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const base =
    "w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition";

  return (
    <label className="block">
      <span className="block text-sm font-medium text-foreground mb-1.5">
        {label}
        {required && <span className="text-primary"> *</span>}
      </span>

      {textarea ? (
        <textarea
          required={required}
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      ) : (
        <input
          required={required}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      )}
    </label>
  );
}

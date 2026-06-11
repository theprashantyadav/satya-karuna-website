import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Check, Heart, IndianRupee, Sparkles, ShieldCheck, Smartphone } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site/Reveal";

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate — ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ Foundation" },
      { name: "description", content: "Scan to pay via UPI, or send any amount. आपका छोटा सहयोग बड़ा बदलाव ला सकता है।" },
      { property: "og:title", content: "Donate — ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ" },
      { property: "og:description", content: "Every rupee turns into food, books, or relief." },
    ],
    links: [{ rel: "canonical", href: "/donate" }],
  }),
  component: DonatePage,
});

const UPI_ID = "satyakaruna@upi";
// UPI QR via image generator service-free: use a public QR image generator. We'll use a data URL via QR API.
const QR_URL = "/qr.jpg";
const IMPACT = [
  { amt: "₹200", text: "One week of ration for an elderly person" },
  { amt: "₹500", text: "Books and stationery for a student" },
  { amt: "₹1,000", text: "Free health check-up for 5 villagers" },
  { amt: "₹5,000", text: "Emergency relief kit for a family of 4" },
];

function DonatePage() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", mobile: "", amount: "", message: "" });

  const copy = async () => {
    await navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="pt-16 pb-6 bg-[var(--gradient-soft)]">
        <div className="container-page">
          <Reveal>
            <span className="chip">Donate</span>
            <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl">
              आपका <span className="text-gradient">छोटा सहयोग</span> किसी की पूरी जिंदगी बदल सकता है।
            </h1>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
              Scan the QR or use the UPI ID below. Every rupee goes directly into welfare work. No middlemen.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid lg:grid-cols-2 gap-10">
          <Reveal className="card-soft p-7 md:p-10">
            <div className="flex items-center gap-2 chip"><Smartphone className="h-3.5 w-3.5" /> Scan & Pay</div>
            <h2 className="mt-4 text-2xl font-bold">Pay via any UPI app</h2>
            <p className="text-muted-foreground mt-1">GPay · PhonePe · Paytm · BHIM</p>
            <div className="mt-6 grid sm:grid-cols-[auto_1fr] gap-6 items-center">
              <div className="relative">
                <div className="absolute -inset-2 rounded-2xl bg-[var(--gradient-warm)] opacity-30 blur-xl" />
                <img src={QR_URL} alt="UPI QR code" className="relative h-56 w-56 rounded-2xl bg-white p-3 shadow-[var(--shadow-soft)]" />
              </div>
              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">UPI ID</div>
                <div className="mt-1 flex items-center gap-3">
                  <span className="font-mono text-lg font-semibold">{UPI_ID}</span>
                  <button onClick={copy} className="h-9 w-9 rounded-full bg-primary/10 text-primary inline-flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition">
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
                <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2"><span className="text-primary">1.</span> Open any UPI app on your phone.</li>
                  <li className="flex gap-2"><span className="text-primary">2.</span> Scan the QR or enter the UPI ID.</li>
                  <li className="flex gap-2"><span className="text-primary">3.</span> Enter any amount — even ₹100 matters.</li>
                  <li className="flex gap-2"><span className="text-primary">4.</span> Send us a screenshot on WhatsApp to receive your receipt.</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-secondary" /> Secure UPI · 100% of funds used for welfare work.
            </div>
          </Reveal>

          <Reveal className="card-soft p-7 md:p-10">
            <div className="chip"><Heart className="h-3.5 w-3.5" /> Tell us</div>
            <h2 className="mt-4 text-2xl font-bold">Send a donation note</h2>
            <p className="text-muted-foreground mt-1">After paying, share your details so we can thank you personally and send a receipt.</p>

            {submitted ? (
              <div className="mt-8 rounded-2xl bg-secondary/10 border border-secondary/30 p-6 text-center">
                <Sparkles className="h-8 w-8 text-secondary mx-auto" />
                <h3 className="mt-3 text-xl font-bold">धन्यवाद! Thank you.</h3>
                <p className="mt-1 text-muted-foreground">Your kindness fuels everything we do. We'll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-6 space-y-4">
                <Field label="Your Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
                <Field label="Mobile" type="tel" value={form.mobile} onChange={(v) => setForm({ ...form, mobile: v })} required />
                <Field label="Amount (₹)" type="number" icon={<IndianRupee className="h-4 w-4" />} value={form.amount} onChange={(v) => setForm({ ...form, amount: v })} />
                <Field label="Message (optional)" textarea value={form.message} onChange={(v) => setForm({ ...form, message: v })} />
                <button type="submit" className="btn-primary w-full justify-center !py-3.5">
                  <Heart className="h-4 w-4" /> Submit
                </button>
              </form>
            )}
          </Reveal>
        </div>

        <div className="container-page mt-16">
          <SectionHeading eyebrow="Impact" title="What your donation can do" />
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {IMPACT.map((i, idx) => (
              <Reveal key={i.amt} delay={idx * 0.05} className="card-soft p-6">
                <div className="text-3xl font-extrabold text-gradient">{i.amt}</div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{i.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, value, onChange, type = "text", required, textarea, icon }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; textarea?: boolean; icon?: React.ReactNode }) {
  const base = "w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition";
  return (
    <label className="block">
      <span className="block text-sm font-medium text-foreground mb-1.5">{label}{required && <span className="text-primary"> *</span>}</span>
      {textarea ? (
        <textarea required={required} value={value} onChange={(e) => onChange(e.target.value)} rows={3} className={base} />
      ) : (
        <div className="relative">
          {icon && <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>}
          <input required={required} type={type} value={value} onChange={(e) => onChange(e.target.value)} className={`${base} ${icon ? "pl-9" : ""}`} />
        </div>
      )}
    </label>
  );
}

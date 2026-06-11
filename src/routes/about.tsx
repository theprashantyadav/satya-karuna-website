import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Compass, Target, Flame, Award, Users, IndianRupee, ArrowRight } from "lucide-react";
import about from "@/assets/about.jpg";
import { Reveal, SectionHeading } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ Foundation" },
      { name: "description", content: "Our story, mission, vision, values, and how the Foundation works at ₹200/month." },
      { property: "og:title", content: "About — ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ Foundation" },
      { property: "og:description", content: "Built by neighbours, for neighbours." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const VALUES = [
  { icon: Heart, title: "Compassion", body: "Service rooted in empathy and kindness." },
  { icon: Compass, title: "Integrity", body: "Transparent decisions and accountable spending." },
  { icon: Target, title: "Impact", body: "Outcomes over optics — measurable change on the ground." },
  { icon: Users, title: "Community", body: "Power of the collective: small contributions, big results." },
];

const TIMELINE = [
  { year: "2022", title: "Foundation Day", body: "A small WhatsApp group of friends pools ₹200 each and helps the first family." },
  { year: "2023", title: "First 100 Members", body: "Membership crosses 100. Monthly drives become regular: food, books, animal care." },
  { year: "2024", title: "Disaster Relief Cell", body: "Volunteers mobilise within 48 hours during regional floods, serving 7 villages." },
  { year: "2025", title: "Statewide Network", body: "Chapters open across cities; scholarships for 200+ students announced." },
  { year: "2026", title: "Today", body: "A growing community of changemakers — and a mission still just beginning." },
];

function AboutPage() {
  return (
    <>
      <section className="relative pt-16 pb-10 overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-soft)]" />
        <div className="container-page relative">
          <Reveal>
            <span className="chip">About Us</span>
            <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl">
              Built by neighbours, <span className="text-gradient">for neighbours.</span>
            </h1>
            <p className="font-deva mt-3 text-xl text-secondary">सेवा ही सबसे बड़ा धर्म है</p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <img src={about} alt="Our community" loading="lazy" className="rounded-3xl aspect-[4/3] object-cover shadow-[var(--shadow-soft)]" />
          </Reveal>
          <div>
            <SectionHeading
              center={false}
              eyebrow="Our Story"
              title="A small idea. A growing movement."
              subtitle="Satya Karuna Foundation began as a simple commitment between friends — give a little, every month, and help someone nearby. That habit grew into a community of hundreds. Today, members across India contribute ₹200 every month, and many give more, to fund welfare work that reaches families, students, animals, and the environment."
            />
            <div className="mt-7 grid sm:grid-cols-2 gap-4">
              <div className="card-soft p-5">
                <div className="flex items-center gap-2 text-primary"><IndianRupee className="h-5 w-5" /><span className="font-bold text-2xl">200</span></div>
                <div className="text-sm text-muted-foreground mt-1">Monthly contribution per member</div>
              </div>
              <div className="card-soft p-5">
                <div className="flex items-center gap-2 text-secondary"><Heart className="h-5 w-5" /><span className="font-bold text-2xl">+ Voluntary</span></div>
                <div className="text-sm text-muted-foreground mt-1">Members may contribute more, anytime</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--gradient-soft)]">
        <div className="container-page grid md:grid-cols-3 gap-6">
          {[
            { icon: Target, title: "Mission", body: "Turn everyday people into everyday changemakers — by lowering the bar for action to ₹200." },
            { icon: Compass, title: "Vision", body: "A society where seva is a habit, and no neighbour is left alone in their hour of need." },
            { icon: Flame, title: "Why We Started", body: "Because help shouldn't wait for a tragedy on the news. It can start on our own street, today." },
          ].map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.title} delay={i * 0.06} className="card-soft p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--gradient-warm)] text-white"><Icon className="h-5 w-5" /></span>
                <h3 className="mt-4 text-xl font-bold">{c.title}</h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">{c.body}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <SectionHeading eyebrow="Core Values" title="What we stand for" />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={i * 0.05} className="card-soft p-6 text-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/30 text-accent-foreground mx-auto"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-4 font-bold">{v.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{v.body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--gradient-soft)]">
        <div className="container-page">
          <SectionHeading eyebrow="Journey" title="A timeline of compassion" />
          <div className="mt-12 relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" aria-hidden />
            <ul className="space-y-10">
              {TIMELINE.map((t, i) => (
                <Reveal key={t.year} delay={i * 0.05} as="li" className="relative md:grid md:grid-cols-2 md:gap-12 items-start">
                  <span className="absolute left-4 md:left-1/2 -translate-x-1/2 mt-2 h-4 w-4 rounded-full bg-primary ring-4 ring-background" />
                  <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"}`}>
                    <div className="chip">{t.year}</div>
                    <h3 className="mt-2 text-xl font-bold">{t.title}</h3>
                    <p className="mt-1 text-muted-foreground leading-relaxed">{t.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <SectionHeading eyebrow="How It Works" title="From your ₹200 to real impact" />
          <div className="mt-10 grid md:grid-cols-4 gap-5">
            {[
              ["01", "Contribute", "Members give ₹200 every month — some give more, voluntarily."],
              ["02", "Plan", "Volunteers identify families, students, and causes that need help most."],
              ["03", "Act", "Funds are deployed in food, fees, medicines, saplings, or relief."],
              ["04", "Report", "Every drive is documented. Members see exactly where their money went."],
            ].map(([n, t, b], i) => (
              <Reveal key={n} delay={i * 0.06} className="card-soft p-6">
                <div className="text-3xl font-extrabold text-gradient">{n}</div>
                <h3 className="mt-3 font-bold">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{b}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <Link to="/join" className="btn-primary"><Award className="h-4 w-4" /> Become a Member</Link>
            <Link to="/activities" className="btn-outline">Explore Activities <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

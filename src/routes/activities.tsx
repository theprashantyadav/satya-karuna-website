import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowRight, Heart } from "lucide-react";
import { activities } from "@/lib/site-data";
import { Reveal, SectionHeading } from "@/components/site/Reveal";

export const Route = createFileRoute("/activities")({
  head: () => ({
    meta: [
      { title: "Activities — ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ Foundation" },
      { name: "description", content: "Six focus areas: families, education, animals, environment, awareness, and disaster relief." },
      { property: "og:title", content: "Our Activities" },
      { property: "og:description", content: "Where every ₹200 turns into real change." },
    ],
    links: [{ rel: "canonical", href: "/activities" }],
  }),
  component: ActivitiesPage,
});

function ActivitiesPage() {
  return (
    <>
      <section className="pt-16 pb-8 bg-[var(--gradient-soft)]">
        <div className="container-page">
          <Reveal>
            <span className="chip">What we do</span>
            <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl">
              Six ways we turn <span className="text-gradient">care into change</span>
            </h1>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
              Every drive — small or large — is funded by our members' monthly contributions. Here's how those ₹200s become impact.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page space-y-14">
          {activities.map((a, i) => {
            const Icon = a.icon;
            const reverse = i % 2 === 1;
            return (
              <Reveal key={a.id} delay={0.05} className={`grid md:grid-cols-2 gap-10 items-center ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative">
                  <div className={`absolute -inset-4 rounded-3xl bg-gradient-to-br ${a.color} opacity-25 blur-2xl`} />
                  <img src={a.image} alt={a.subtitle} loading="lazy" className="relative rounded-3xl aspect-[4/3] object-cover shadow-[var(--shadow-soft)]" />
                </div>
                <div>
                  <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 bg-gradient-to-br ${a.color} text-white text-xs font-semibold`}>
                    <Icon className="h-3.5 w-3.5" /> Activity {i + 1}
                  </span>
                  <h2 className="font-deva mt-4 text-3xl md:text-4xl font-bold">{a.title}</h2>
                  <h3 className="mt-1 text-lg text-muted-foreground">{a.subtitle}</h3>
                  <ul className="mt-5 space-y-2.5">
                    {a.items.map((it) => (
                      <li key={it} className="flex items-start gap-2.5">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="text-foreground">{it}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex gap-3">
                    <Link to="/donate" className="btn-primary"><Heart className="h-4 w-4" /> Support this cause</Link>
                    <Link to="/join" className="btn-outline">Volunteer <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}

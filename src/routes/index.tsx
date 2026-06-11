import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Heart,
  HandHeart,
  PlayCircle,
  Quote,
  Sparkles,
  Star,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

const hero = "/gallery/satya.png";
const about = "/gallery/Education-and-student-support.jpeg";
import { Counter } from "@/components/site/Counter";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { activities, faqs, stats, stories, testimonials } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ Foundation — सेवा • करुणा • मानवता" },
      {
        name: "description",
        content:
          "एक छोटा प्रयास… अनेक जीवों के लिए जीवनदान बन सकता है।",
      },
      { property: "og:title", content: "ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ Foundation" },
      { property: "og:description", content: "Together we make a difference. Join us." },
      { property: "og:image", content: "/og-home.jpg" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutBlock />
      <Mission />
      <LatestActivities />
      <SuccessStories />
      <Testimonials />
      <PhotoHighlights />
      <VideoHighlight />
      <CTA />
      <FAQ />
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <img
        src={hero}
        alt="Volunteers helping families and children"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[var(--gradient-hero)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      <div className="container-page relative z-10 py-24 md:py-32 text-white">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase border border-white/25"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent" />A community of compassion since day one
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-5 text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl"
        >
          ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ <span className="text-gradient">Foundation</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-deva mt-4 text-2xl md:text-3xl text-accent tracking-wide"
        >
          सेवा • करुणा • मानवता
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-5 max-w-2xl text-base md:text-lg text-white/85 leading-relaxed"
        >
          एक छोटा प्रयास… अनेक जीवों के लिए जीवनदान बन सकता है। 🌸.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Link to="/join" className="btn-primary">
            <HandHeart className="h-4 w-4" /> Join Foundation
          </Link>
          <Link to="/donate" className="btn-ghost">
            <Heart className="h-4 w-4" /> Donate Now
          </Link>
          <Link to="/activities" className="btn-ghost">
            View Activities <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center text-white/70 text-xs gap-1"
        >
          Scroll <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="section-pad bg-[var(--gradient-soft)]">
      <div className="container-page">
        <Reveal className="text-center mb-10">
          <span className="chip">Our Impact</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold">Small contributions. Big change.</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05} className="card-soft p-6 text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-gradient">
                <Counter to={s.value} />
              </div>
              <div className="mt-2 text-sm font-medium text-muted-foreground">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutBlock() {
  return (
    <section className="section-pad">
      <div className="container-page grid md:grid-cols-2 gap-12 items-center">
        <Reveal className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-[var(--gradient-warm)] opacity-15 blur-3xl" />
          <img
            src={about}
            alt="Our community of volunteers"
            loading="lazy"
            width={1280}
            height={900}
            className="relative rounded-3xl shadow-[var(--shadow-soft)] aspect-[4/3] object-cover"
          />
        </Reveal>
        <div>
          <SectionHeading
            center={false}
            eyebrow="About Foundation"
            title={<>Built by neighbours, <span className="text-gradient">for neighbours.</span></>}
            subtitle="Satya Karuna Foundation is a community-driven social organization. Members contribute ₹200 every month — and many give more — pooling kindness into action that reaches families, students, animals, and the planet."
          />
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            {[
              ["₹200", "Monthly contribution"],
              ["100%", "Funds to welfare"],
              ["48 hrs", "Average relief response"],
              ["Pan-India", "Volunteer network"],
            ].map(([k, v]) => (
              <div key={v} className="card-soft p-4">
                <div className="text-xl font-bold text-primary">{k}</div>
                <div className="text-sm text-muted-foreground">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-7 flex gap-3 flex-wrap">
            <Link to="/about" className="btn-primary">Our Story <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/join" className="btn-outline">Become a Member</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Mission() {
  const cards = [
    { title: "Our Mission", body: "Mobilise everyday people to deliver tangible welfare — meals, books, medicines, saplings — to those who need it most." },
    { title: "Our Vision", body: "A society where service is a daily habit and no one is left behind in their hour of need." },
    { title: "Our Values", body: "Truth, Compassion, Humanity. Transparency in every rupee, dignity in every interaction." },
  ];
  return (
    <section className="section-pad bg-[var(--gradient-soft)]">
      <div className="container-page">
        <SectionHeading eyebrow="What drives us" title="Mission, Vision & Values" />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08} className="card-soft p-7">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--gradient-warm)] text-white">
                <Heart className="h-5 w-5" fill="currentColor" />
              </span>
              <h3 className="mt-5 text-xl font-bold">{c.title}</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{c.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function LatestActivities() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <SectionHeading
          eyebrow="Latest Activities"
          title="Where your contribution shows up"
          subtitle="Six focus areas where members put care into action every month."
        />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.slice(0, 6).map((a, i) => {
            const Icon = a.icon;
            return (
              <Reveal key={a.id} delay={i * 0.06}>
                <Link to="/activities" className="card-soft block overflow-hidden h-full">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={a.image}
                      alt={a.subtitle}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 hover:scale-105"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${a.color} opacity-30 mix-blend-multiply`}
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground">
                      <Icon className="h-3.5 w-3.5 text-primary" /> {a.subtitle}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-deva text-lg font-semibold">{a.title}</h3>
                    <ul className="mt-2 text-sm text-muted-foreground space-y-1">
                      {a.items.slice(0, 3).map((it) => (
                        <li key={it} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <Link to="/activities" className="btn-outline">
            All Activities <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function SuccessStories() {
  return (
    <section className="section-pad bg-[var(--gradient-soft)]">
      <div className="container-page">
        <SectionHeading eyebrow="Success Stories" title="Lives changed, one act at a time" />
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {stories.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07} className="card-soft p-7">
              <span className="chip">{s.tag}</span>
              <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{s.body}</p>
              <div className="mt-5 flex items-center gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4" fill="currentColor" />)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <SectionHeading eyebrow="Volunteer Voices" title="Why they keep showing up" />
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06} className="card-soft p-7 relative">
              <Quote className="h-8 w-8 text-primary/30 absolute top-5 right-5" />
              <p className="text-foreground leading-relaxed">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.name}
                  className="h-14 w-14 rounded-full object-cover border-2 border-primary"
                />

                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PhotoHighlights() {
  const imgs = activities.slice(0, 6).map((a) => a.image);
  return (
    <section className="section-pad bg-[var(--gradient-soft)]">
      <div className="container-page">
        <SectionHeading eyebrow="Gallery" title="Photo highlights" subtitle="Moments from the field." />
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {imgs.map((src, i) => (
            <Reveal key={i} delay={i * 0.04} className={`overflow-hidden rounded-2xl ${i === 0 ? "row-span-2 md:col-span-2" : ""}`}>
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover aspect-square hover:scale-105 transition duration-700" />
            </Reveal>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/gallery" className="btn-outline">Open Gallery <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}

function VideoHighlight() {
  return (
    <section className="section-pad">
      <div className="container-page grid md:grid-cols-2 gap-10 items-center">
        <Reveal className="relative rounded-3xl overflow-hidden aspect-video bg-black">
          <video
            controls
            poster="/gallery/satya.png"
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/gallery/satyakaruna-videv.mp4" type="video/mp4" />
          </video>
        </Reveal>
        <div>
          <SectionHeading
            center={false}
            eyebrow="Video Highlights"
            title="See the work, not just the words"
            subtitle="A short film about our journey — the families, the volunteers, and the moments that keep us going."
          />
          <Link to="/gallery" className="btn-primary mt-6">
            <PlayCircle className="h-4 w-4" /> Watch more
          </Link>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl p-10 md:p-16 text-center text-white bg-[var(--gradient-warm)] shadow-[var(--shadow-warm)]">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-black/10 blur-3xl" />
          <span className="relative inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" /> Be the change
          </span>
          <h2 className="relative mt-4 text-3xl md:text-5xl font-extrabold">
            एक छोटा प्रयास, किसी की पूरी जिंदगी बदल सकता है
          </h2>
          <p className="relative mt-4 max-w-2xl mx-auto text-white/90">
            Together We Can Make A Difference. Join hundreds of members making seva a daily practice.
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/join" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-primary font-semibold hover:shadow-xl transition">
              <HandHeart className="h-4 w-4" /> Join Foundation
            </Link>
            <Link to="/donate" className="btn-ghost"><Heart className="h-4 w-4" /> Donate Now</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="section-pad bg-[var(--gradient-soft)]">
      <div className="container-page max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-8 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full card-soft p-5 text-left flex items-start gap-4"
              >
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">
                  {i + 1}
                </span>
                <span className="flex-1">
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-semibold">{f.q}</span>
                    <ChevronDown className={`h-4 w-4 transition ${open === i ? "rotate-180 text-primary" : ""}`} />
                  </span>
                  <motion.span
                    initial={false}
                    animate={{ height: open === i ? "auto" : 0, opacity: open === i ? 1 : 0 }}
                    className="block overflow-hidden text-sm text-muted-foreground leading-relaxed"
                  >
                    <span className="block pt-2">{f.a}</span>
                  </motion.span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ChevronLeft, ChevronRight, Image as ImageIcon, Film } from "lucide-react";
import { fetchPhotos, fetchVideos, photoCategories, videoCategories, type Photo, type Video } from "@/lib/gallery-data";
import { Reveal, SectionHeading } from "@/components/site/Reveal";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ Foundation" },
      { name: "description", content: "Photos and videos from our drives, camps, and field work across India." },
      { property: "og:title", content: "Gallery — ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ Foundation" },
      { property: "og:description", content: "Moments from the field." },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

const PAGE_SIZE = 9;

function GalleryPage() {
  const [tab, setTab] = useState<"photos" | "videos">("photos");
  return (
    <>
      <section className="pt-16 pb-6 bg-[var(--gradient-soft)]">
        <div className="container-page">
          <Reveal>
            <span className="chip">Gallery</span>
            <h1 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight">Moments from the field</h1>
            <p className="mt-3 text-muted-foreground text-lg max-w-2xl">Every photo is proof that small contributions, multiplied by many, become a movement.</p>
          </Reveal>

          <div className="mt-8 inline-flex bg-card border border-border rounded-full p-1">
            {(["photos", "videos"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-5 py-2 rounded-full text-sm font-semibold inline-flex items-center gap-2 transition ${tab === t ? "bg-[var(--gradient-warm)] text-white shadow-[var(--shadow-warm)]" : "text-muted-foreground hover:text-foreground"}`}
              >
                {t === "photos" ? <ImageIcon className="h-4 w-4" /> : <Film className="h-4 w-4" />}
                {t === "photos" ? "Photos" : "Videos"}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">{tab === "photos" ? <PhotosTab /> : <VideosTab />}</div>
      </section>
    </>
  );
}

function PhotosTab() {
  const [photos, setPhotos] = useState<Photo[] | null>(null);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [page, setPage] = useState(1);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    fetchPhotos().then(setPhotos);
  }, []);

  const filtered = useMemo(() => {
    if (!photos) return [];
    return photos.filter(
      (p) => (cat === "All" || p.category === cat) && p.title.toLowerCase().includes(q.toLowerCase()),
    );
  }, [photos, q, cat]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const view = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => setPage(1), [q, cat]);

  return (
    <>
      <FilterBar categories={photoCategories} cat={cat} setCat={setCat} q={q} setQ={setQ} />

      {!photos ? (
        <SkeletonGrid />
      ) : view.length === 0 ? (
        <Empty />
      ) : (
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          {view.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.03} className="mb-4 break-inside-avoid">
              <button onClick={() => setLightbox(i)} className="group block w-full overflow-hidden rounded-2xl card-soft">
                <img src={p.src} alt={p.title} loading="lazy" className="w-full h-auto object-cover group-hover:scale-105 transition duration-700" />
                <div className="p-3 text-left">
                  <div className="text-sm font-semibold">{p.title}</div>
                  <div className="text-xs text-muted-foreground">{p.category}</div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      )}

      {pages > 1 && <Pager page={page} pages={pages} setPage={setPage} />}

      <AnimatePresence>
        {lightbox !== null && view[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-5 right-5 h-10 w-10 rounded-full bg-white/15 text-white inline-flex items-center justify-center hover:bg-white/25">
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i === null ? 0 : (i - 1 + view.length) % view.length)); }}
              className="absolute left-3 md:left-8 h-12 w-12 rounded-full bg-white/15 text-white inline-flex items-center justify-center hover:bg-white/25"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.img
              key={view[lightbox].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              src={view[lightbox].src}
              alt={view[lightbox].title}
              className="max-h-[85vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i === null ? 0 : (i + 1) % view.length)); }}
              className="absolute right-3 md:right-8 h-12 w-12 rounded-full bg-white/15 text-white inline-flex items-center justify-center hover:bg-white/25"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function VideosTab() {
  const [videos, setVideos] = useState<Video[] | null>(null);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [playing, setPlaying] = useState<Video | null>(null);

  useEffect(() => {
    fetchVideos().then(setVideos);
  }, []);

  const filtered = useMemo(() => {
    if (!videos) return [];
    return videos.filter((v) => (cat === "All" || v.category === cat) && v.title.toLowerCase().includes(q.toLowerCase()));
  }, [videos, q, cat]);

  return (
    <>
      <FilterBar categories={videoCategories} cat={cat} setCat={setCat} q={q} setQ={setQ} />

      {!videos ? (
        <SkeletonGrid />
      ) : filtered.length === 0 ? (
        <Empty />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.04} className="card-soft overflow-hidden">
              <button onClick={() => setPlaying(v)} className="relative block w-full aspect-video overflow-hidden group">
                <img src={v.poster} alt={v.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
                <div className="absolute inset-0 bg-black/30 grid place-items-center">
                  <span className="h-14 w-14 rounded-full bg-white/95 text-primary inline-flex items-center justify-center shadow-lg">
                    <Film className="h-6 w-6" />
                  </span>
                </div>
              </button>
              <div className="p-4">
                <div className="font-semibold">{v.title}</div>
                <div className="text-xs text-muted-foreground">{v.category}</div>
              </div>
            </Reveal>
          ))}
        </div>
      )}

      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur flex items-center justify-center p-4"
            onClick={() => setPlaying(null)}
          >
            <button className="absolute top-5 right-5 h-10 w-10 rounded-full bg-white/15 text-white inline-flex items-center justify-center">
              <X className="h-5 w-5" />
            </button>
            <div
              className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                controls
                autoPlay
                poster={playing.poster}
                className="h-full w-full"
              >
                <source src={playing.src} type="video/mp4" />
              </video>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function FilterBar({ categories, cat, setCat, q, setQ }: { categories: string[]; cat: string; setCat: (s: string) => void; q: string; setQ: (s: string) => void; }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition ${cat === c ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-muted-foreground hover:text-foreground"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <label className="relative w-full md:w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="w-full pl-9 pr-4 py-2.5 rounded-full bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/40 text-sm" />
      </label>
    </div>
  );
}

function Pager({ page, pages, setPage }: { page: number; pages: number; setPage: (n: number) => void }) {
  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} className="h-10 w-10 rounded-full border border-border inline-flex items-center justify-center disabled:opacity-40">
        <ChevronLeft className="h-4 w-4" />
      </button>
      {Array.from({ length: pages }).map((_, i) => (
        <button key={i} onClick={() => setPage(i + 1)} className={`h-10 min-w-10 px-3 rounded-full text-sm font-semibold ${page === i + 1 ? "bg-primary text-primary-foreground" : "border border-border"}`}>
          {i + 1}
        </button>
      ))}
      <button onClick={() => setPage(Math.min(pages, page + 1))} disabled={page === pages} className="h-10 w-10 rounded-full border border-border inline-flex items-center justify-center disabled:opacity-40">
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function SkeletonGrid() {
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="rounded-2xl aspect-[4/3] bg-muted animate-pulse" />
      ))}
    </div>
  );
}

function Empty() {
  return (
    <div className="py-24 text-center text-muted-foreground">
      <ImageIcon className="h-10 w-10 mx-auto opacity-40" />
      <p className="mt-3">No results found. Try a different keyword or category.</p>
    </div>
  );
}

import { Link } from "@tanstack/react-router";
import { Heart, Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-[var(--gradient-soft)]">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--gradient-warm)] text-white">
              <Heart className="h-5 w-5" fill="currentColor" />
            </span>

            <div>
              <div className="font-bold text-foreground">ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ Foundation</div>
              <div className="text-xs font-semibold text-primary tracking-[0.2em] uppercase">
                सेवा • करुणा • मानवता
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-md">
            एक छोटा प्रयास… अनेक जीवों के लिए जीवनदान बन सकता है। 🌸
          </p>

          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://www.instagram.com/satya_karuna_seva"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="h-10 w-10 rounded-full bg-card border border-border inline-flex items-center justify-center hover:text-primary hover:border-primary transition"
            >
              <Instagram className="h-4 w-4" />
            </a>

            <a
              href="https://www.facebook.com/share/1KttuFF9RH/?mibextid=wwXIfr"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="h-10 w-10 rounded-full bg-card border border-border inline-flex items-center justify-center hover:text-primary hover:border-primary transition"
            >
              <Facebook className="h-4 w-4" />
            </a>

            <a
              href="https://wa.me/917414836516"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="h-10 w-10 rounded-full bg-card border border-border inline-flex items-center justify-center hover:text-secondary hover:border-secondary transition"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-foreground mb-3">Quick Links</h4>

          <ul className="space-y-2 text-sm text-muted-foreground">
            {[
              { to: "/about", label: "About Us" },
              { to: "/activities", label: "Activities" },
              { to: "/gallery", label: "Gallery" },
              { to: "/join", label: "Join Foundation" },
              { to: "/donate", label: "Donate" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-primary transition">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-foreground mb-3">Reach Us</h4>

          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <MapPin className="h-4 w-4 mt-0.5 text-primary" />
              India
            </li>

            <li className="flex gap-2">
              <Phone className="h-4 w-4 mt-0.5 text-primary" />
              <div>
                <div>+91 7414836516</div>
                <div>+91 7062319127</div>
                <div>+91 9828740131</div>
              </div>
            </li>

            <li className="flex gap-2">
              <Mail className="h-4 w-4 mt-0.5 text-primary" />
              <span className="break-all">satyakarunasevatrust@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} ꜱᴀᴛʏᴀ ᴋᴀʀᴜɴᴀ Foundation. All rights reserved.</span>

          <span className="inline-flex items-center gap-1.5">
            Designed with <Heart className="h-3.5 w-3.5 text-primary" fill="currentColor" /> for
            Social Service
          </span>
        </div>
      </div>
    </footer>
  );
}

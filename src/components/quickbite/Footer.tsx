import { Flame, Instagram, Twitter, Facebook, Apple, Smartphone } from "lucide-react";

const cols = [
  { title: "Company", links: ["About", "Careers", "Press", "Blog"] },
  { title: "Support", links: ["Help Center", "Contact", "Safety", "Accessibility"] },
  { title: "Legal", links: ["Privacy Policy", "Terms", "Cookies", "Licenses"] },
];

export const Footer = () => (
  <footer className="border-t border-border bg-secondary/40">
    <div className="container py-16 grid md:grid-cols-2 lg:grid-cols-5 gap-10">
      <div className="lg:col-span-2">
        <a href="#" className="flex items-center gap-2">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
            <Flame className="w-5 h-5" />
          </span>
          <span className="font-display font-extrabold text-xl">QuickBite</span>
        </a>
        <p className="mt-4 text-sm text-muted-foreground max-w-sm">
          Order your favorite food instantly. Curated restaurants, lightning-fast delivery.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-foreground text-background hover:opacity-90 transition-opacity">
            <Apple className="w-5 h-5" />
            <div className="text-left">
              <p className="text-[10px] opacity-70 leading-none">Download on the</p>
              <p className="text-sm font-semibold leading-tight">App Store</p>
            </div>
          </button>
          <button className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-foreground text-background hover:opacity-90 transition-opacity">
            <Smartphone className="w-5 h-5" />
            <div className="text-left">
              <p className="text-[10px] opacity-70 leading-none">Get it on</p>
              <p className="text-sm font-semibold leading-tight">Google Play</p>
            </div>
          </button>
        </div>
      </div>

      {cols.map((c) => (
        <div key={c.title}>
          <h4 className="font-display font-bold text-sm uppercase tracking-wider">{c.title}</h4>
          <ul className="mt-4 space-y-2.5">
            {c.links.map((l) => (
              <li key={l}>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div className="border-t border-border">
      <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} QuickBite. All rights reserved.</p>
        <div className="flex gap-2">
          {[Instagram, Twitter, Facebook].map((Icon, i) => (
            <a key={i} href="#" aria-label="social" className="w-9 h-9 rounded-full border border-border grid place-items-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

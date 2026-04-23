import { Star } from "lucide-react";

const reviews = [
  { name: "Sarah M.", role: "Foodie", text: "QuickBite changed my lunch routine. The food arrives hot and the app is buttery smooth.", rating: 5 },
  { name: "James T.", role: "Designer", text: "Cleanest food delivery experience I've used. The cart UX is *chef's kiss*.", rating: 5 },
  { name: "Priya R.", role: "Engineer", text: "I love the curated restaurants. No clutter, just the best of the city.", rating: 5 },
  { name: "Daniel O.", role: "Student", text: "Cheap, fast, delicious. My triple-threat. Pizza arrived in 18 minutes!", rating: 5 },
  { name: "Emma L.", role: "Marketer", text: "The dark mode is gorgeous. Ordering at 11pm feels like a treat.", rating: 5 },
  { name: "Marco V.", role: "Chef", text: "As a chef, I appreciate how QuickBite respects the food. Packaging is on point.", rating: 5 },
];

export const Testimonials = () => {
  const loop = [...reviews, ...reviews];
  return (
    <section className="py-20 md:py-28 overflow-hidden bg-gradient-warm">
      <div className="container text-center mb-12">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">Loved by thousands</p>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight mt-2">
          What our foodies say
        </h2>
      </div>

      <div className="relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex gap-5 w-max animate-marquee">
          {loop.map((r, i) => (
            <article key={i} className="w-80 shrink-0 bg-card border border-border rounded-3xl p-6 shadow-card">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: r.rating }).map((_, k) => (
                  <Star key={k} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm leading-relaxed">"{r.text}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground text-sm font-bold">
                  {r.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

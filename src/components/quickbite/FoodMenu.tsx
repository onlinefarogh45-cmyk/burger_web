import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, foods, type Category } from "@/data/quickbite";
import { useCart } from "@/context/CartContext";

gsap.registerPlugin(ScrollTrigger);

export const FoodMenu = () => {
  const [active, setActive] = useState<Category>("All");
  const root = useRef<HTMLDivElement>(null);
  const { add } = useCart();

  const visible = useMemo(
    () => (active === "All" ? foods : foods.filter((f) => f.category === active)),
    [active]
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".food-card", {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    gsap.fromTo(".food-card", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: "power2.out" });
  }, [active]);

  return (
    <section id="menu" ref={root} className="container py-20 md:py-28">
      <div className="text-center mb-10">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">Today's menu</p>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight mt-2">
          What are you craving?
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
              active === c
                ? "bg-gradient-primary text-primary-foreground shadow-glow scale-105"
                : "bg-secondary text-foreground hover:bg-muted"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {visible.map((f) => (
          <article
            key={f.id}
            className="food-card group relative rounded-3xl bg-card border border-border shadow-card p-5 pt-20 hover:shadow-glow transition-all duration-500 hover:-translate-y-1"
          >
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-32">
              <img
                src={f.image}
                alt={f.name}
                width={300}
                height={300}
                loading="lazy"
                className="w-full h-full object-contain drop-shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500"
              />
            </div>
            <h3 className="font-display font-bold text-lg leading-snug mt-2">{f.name}</h3>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{f.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-display font-extrabold text-xl">${f.price.toFixed(2)}</span>
              <Button
                size="icon"
                onClick={() => add(f)}
                aria-label={`Add ${f.name} to cart`}
                className="rounded-full bg-gradient-primary text-primary-foreground shadow-glow hover:scale-110 transition-transform"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

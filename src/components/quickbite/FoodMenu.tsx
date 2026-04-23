import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { categories, getProducts, type Category } from "@/data/quickbite";
import { useCart } from "@/context/CartContext";

gsap.registerPlugin(ScrollTrigger);

export const FoodMenu = () => {
  const [active, setActive] = useState<Category>("All");
  const root = useRef<HTMLDivElement>(null);
  const { add } = useCart();

  const { data: visible = [], isLoading } = useQuery({
    queryKey: ["products", active],
    queryFn: () => getProducts({ category: active }),
  });

  useEffect(() => {
    if (isLoading) return;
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
  }, [isLoading]);

  useEffect(() => {
    gsap.fromTo(
      ".food-card",
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: "power2.out" }
    );
  }, [visible]);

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
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-3xl bg-card border border-border p-5 pt-20 relative">
                <Skeleton className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full" />
                <Skeleton className="h-5 w-3/4 mt-2" />
                <Skeleton className="h-4 w-full mt-2" />
                <Skeleton className="h-9 w-full mt-4" />
              </div>
            ))
          : visible.map((f) => (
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
                <div className="flex items-start justify-between gap-2 mt-2">
                  <h3 className="font-display font-bold text-lg leading-snug">{f.name}</h3>
                  <span className="shrink-0 inline-flex items-center gap-0.5 text-xs font-semibold text-muted-foreground">
                    <Star className="w-3 h-3 fill-accent text-accent" />
                    {f.rating}
                  </span>
                </div>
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

        {!isLoading && visible.length === 0 && (
          <p className="col-span-full text-center text-muted-foreground py-12">
            No dishes in this category yet — check back soon.
          </p>
        )}
      </div>
    </section>
  );
};

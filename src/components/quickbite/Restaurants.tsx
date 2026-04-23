import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Clock } from "lucide-react";
import { getRestaurants } from "@/data/quickbite";
import { Skeleton } from "@/components/ui/skeleton";

gsap.registerPlugin(ScrollTrigger);

export const Restaurants = () => {
  const root = useRef<HTMLDivElement>(null);
  const { data: restaurants = [], isLoading } = useQuery({
    queryKey: ["restaurants"],
    queryFn: getRestaurants,
  });

  useEffect(() => {
    if (isLoading) return;
    const ctx = gsap.context(() => {
      gsap.from(".rest-card", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, [isLoading]);

  return (
    <section id="restaurants" ref={root} className="container py-20 md:py-28">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
        <div>
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">Trending now</p>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight mt-2">
            Popular restaurants
          </h2>
        </div>
        <a href="#menu" className="text-sm font-semibold underline-offset-4 hover:underline">
          See all →
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-3xl bg-card border border-border overflow-hidden">
                <Skeleton className="aspect-[4/3] w-full" />
                <div className="p-5 space-y-2">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))
          : restaurants.map((r) => (
              <article
                key={r.id}
                className="rest-card group relative overflow-hidden rounded-3xl bg-card border border-border shadow-card hover:shadow-glow transition-all duration-500 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={r.image}
                    alt={r.name}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-background/90 backdrop-blur text-xs font-bold flex items-center gap-1">
                  <Star className="w-3 h-3 fill-accent text-accent" />
                  {r.rating}
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg leading-snug">{r.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{r.cuisine}</p>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" /> {r.deliveryTime}
                    </span>
                    <span className="font-semibold text-primary">{r.priceRange}</span>
                  </div>
                </div>
              </article>
            ))}
      </div>
    </section>
  );
};

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Timer } from "lucide-react";
import burger from "@/assets/burger.png";
import pizza from "@/assets/pizza.png";
import drink from "@/assets/drink.png";

export const Hero = () => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.6 })
        .from(".hero-title > span", { y: 60, opacity: 0, duration: 0.9, stagger: 0.08 }, "-=0.3")
        .from(".hero-sub", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
        .from(".hero-cta", { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 }, "-=0.4")
        .from(".hero-stat", { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 }, "-=0.4")
        .from(".hero-food", { scale: 0.4, opacity: 0, rotate: -30, duration: 1.2, ease: "elastic.out(1, 0.6)", stagger: 0.15 }, "-=0.6");

      gsap.to(".float-a", { y: -22, duration: 3.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".float-b", { y: -16, duration: 4.2, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.4 });
      gsap.to(".float-c", { y: -28, duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.8 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="hero-eyebrow inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary border border-border text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            #1 food delivery in your city
          </div>

          <h1 className="hero-title mt-6 font-display font-extrabold text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight">
            <span className="block">Order your</span>
            <span className="block">favorite food</span>
            <span className="block text-gradient">instantly.</span>
          </h1>

          <p className="hero-sub mt-6 text-lg text-muted-foreground max-w-xl">
            Discover the best restaurants near you. Lightning-fast delivery, hand-picked menus,
            and flavors you'll fall in love with — all in one tap.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="hero-cta h-12 px-7 rounded-full bg-gradient-primary text-primary-foreground shadow-glow hover:scale-[1.03] transition-transform">
              <a href="#restaurants">
                Browse Restaurants <ArrowRight className="ml-1.5 w-4 h-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="hero-cta h-12 px-7 rounded-full">
              <a href="#offers">View Offers</a>
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            {[
              { k: "500+", v: "Restaurants" },
              { k: "20 min", v: "Avg delivery" },
              { k: "4.9★", v: "User rating" },
            ].map((s) => (
              <div key={s.v} className="hero-stat">
                <dt className="font-display text-2xl md:text-3xl font-bold">{s.k}</dt>
                <dd className="text-xs text-muted-foreground mt-1">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative h-[420px] md:h-[520px]">
          <div className="absolute inset-0 grid place-items-center">
            <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-full bg-gradient-warm border border-border/50 animate-spin-slow" />
          </div>

          <img
            src={burger}
            alt="Cheeseburger"
            width={420}
            height={420}
            className="hero-food float-a absolute top-4 left-1/2 -translate-x-1/2 w-56 md:w-72 drop-shadow-2xl"
          />
          <img
            src={pizza}
            alt="Pepperoni pizza"
            width={300}
            height={300}
            loading="lazy"
            className="hero-food float-b absolute bottom-4 left-2 w-32 md:w-44 drop-shadow-2xl"
          />
          <img
            src={drink}
            alt="Orange drink"
            width={200}
            height={300}
            loading="lazy"
            className="hero-food float-c absolute bottom-0 right-2 w-24 md:w-32 drop-shadow-2xl"
          />

          <div className="hero-food float-b absolute top-10 right-2 md:right-6 px-3 py-2 rounded-2xl bg-card shadow-card border border-border flex items-center gap-2">
            <Star className="w-4 h-4 fill-accent text-accent" />
            <span className="text-sm font-semibold">4.9 rated</span>
          </div>
          <div className="hero-food float-a absolute bottom-20 left-0 px-3 py-2 rounded-2xl bg-card shadow-card border border-border flex items-center gap-2">
            <Timer className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">20 min delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
};

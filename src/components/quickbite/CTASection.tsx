import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import burger from "@/assets/burger.png";
import pizza from "@/assets/pizza.png";

gsap.registerPlugin(ScrollTrigger);

export const CTASection = () => {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".cta-parallax-1", {
        y: -80,
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.to(".cta-parallax-2", {
        y: -40,
        rotate: 20,
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="offers" ref={root} className="container py-20 md:py-28">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-primary text-primary-foreground p-10 md:p-20 text-center shadow-glow">
        <img src={burger} alt="" aria-hidden width={300} height={300} loading="lazy" className="cta-parallax-1 absolute -top-10 -left-10 w-40 md:w-56 opacity-60 rotate-12" />
        <img src={pizza} alt="" aria-hidden width={300} height={300} loading="lazy" className="cta-parallax-2 absolute -bottom-12 -right-10 w-44 md:w-64 opacity-60 -rotate-12" />

        <div className="relative">
          <p className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] opacity-80">Limited time</p>
          <h2 className="font-display text-4xl md:text-6xl font-extrabold mt-3">Hungry? Order now.</h2>
          <p className="mt-4 max-w-xl mx-auto opacity-90">
            Get 30% off your first order + free delivery on orders over $20. Tap, eat, repeat.
          </p>
          <Button asChild size="lg" className="mt-8 h-14 px-8 rounded-full bg-background text-foreground hover:bg-background/90 hover:scale-105 transition-transform shadow-soft text-base font-bold">
            <a href="#menu">Order Now →</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

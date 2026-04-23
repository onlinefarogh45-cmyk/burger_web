import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Store, ShoppingBag, Bike } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { icon: Store, title: "Choose Restaurant", desc: "Pick from 500+ local favorites curated for you." },
  { icon: ShoppingBag, title: "Add Food to Cart", desc: "Tap to add — combos, sides and drinks included." },
  { icon: Bike, title: "Get Fast Delivery", desc: "Track your rider live. Hot food in 20 minutes." },
];

export const HowItWorks = () => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".step-card", {
        y: 60,
        opacity: 0,
        duration: 0.7,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
      gsap.from(".step-icon", {
        scale: 0,
        rotate: -90,
        duration: 0.8,
        stagger: 0.18,
        ease: "back.out(2)",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="how" ref={root} className="container py-20 md:py-28">
      <div className="text-center mb-14 max-w-2xl mx-auto">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider">How it works</p>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight mt-2">
          Three taps to your table
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6 relative">
        {steps.map((s, i) => (
          <div key={s.title} className="step-card relative bg-card border border-border rounded-3xl p-8 shadow-card hover:shadow-glow transition-shadow">
            <div className="step-icon w-14 h-14 rounded-2xl bg-gradient-primary text-primary-foreground grid place-items-center shadow-glow">
              <s.icon className="w-6 h-6" />
            </div>
            <span className="absolute top-6 right-6 font-display text-5xl font-extrabold text-muted/40">
              0{i + 1}
            </span>
            <h3 className="font-display font-bold text-xl mt-6">{s.title}</h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

import { useEffect } from "react";
import { Navbar } from "@/components/quickbite/Navbar";
import { Hero } from "@/components/quickbite/Hero";
import { SearchSection } from "@/components/quickbite/SearchSection";
import { Restaurants } from "@/components/quickbite/Restaurants";
import { FoodMenu } from "@/components/quickbite/FoodMenu";
import { HowItWorks } from "@/components/quickbite/HowItWorks";
import { Testimonials } from "@/components/quickbite/Testimonials";
import { CTASection } from "@/components/quickbite/CTASection";
import { Footer } from "@/components/quickbite/Footer";
import { CartDrawer } from "@/components/quickbite/CartDrawer";

const Index = () => {
  useEffect(() => {
    document.title = "QuickBite — Order your favorite food instantly";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <SearchSection />
        <Restaurants />
        <FoodMenu />
        <HowItWorks />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
};

export default Index;

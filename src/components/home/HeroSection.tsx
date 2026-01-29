import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroWedding from "@/assets/hero-wedding.jpg";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Hero Image with Overlay */}
      <div className="relative h-[500px] md:h-[600px]">
        <img
          src={heroWedding}
          alt="Elegant Somali wedding setup with pink sofa and roses"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/30 to-foreground/50" />
        
        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-2 animate-fade-in">
            Qorshee Arooskaaga
          </h1>
          <p className="font-display text-2xl md:text-3xl lg:text-4xl text-white/90 italic mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Rasmiga Ah
          </p>
          <p className="text-white/80 text-base md:text-lg max-w-lg mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Your all-in-one platform for a modern Somali wedding, from the Nikah
            to the elegant reception.
          </p>
          <Button variant="hero" size="xl" className="animate-fade-in" style={{ animationDelay: "0.3s" }} asChild>
            <Link to="/auth">Get Started</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

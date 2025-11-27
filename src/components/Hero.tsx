import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-fashion.jpg";
import pfcLogo from "@/assets/pfc-logo.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 opacity-10">
        <img 
          src={heroImage} 
          alt="Elegant fashion workspace" 
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>
      
      <div className="container mx-auto px-4 py-16 md:py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="mb-6 md:mb-8 flex justify-center">
            <img 
              src={pfcLogo} 
              alt="Pavi's Fashion Curves Logo" 
              className="w-28 h-28 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full shadow-glow hover-lift"
            />
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 text-foreground leading-tight px-4">
            Pavi's Fashion Curves
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-3 md:mb-4 font-serif italic px-4">
            Designing Women's Dreams, Stitch by Stitch
          </p>
          
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground mb-8 md:mb-12 max-w-2xl mx-auto px-4">
            Every stitch tells a story of style and confidence. Experience bespoke fashion tailored to perfection.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => scrollToSection("gallery")}
              className="group"
            >
              View Designs
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => scrollToSection("contact")}
            >
              Contact Us
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-6 md:bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

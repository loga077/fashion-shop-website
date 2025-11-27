import { Scissors, Sparkles, Ruler } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-16 md:py-20 bg-gradient-soft">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-foreground px-4">
            The Art of Fashion
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed px-4">
            At Pavi's Fashion Curves, we believe every woman deserves to feel extraordinary. 
            Our passion for design and dedication to craftsmanship transforms fabric into 
            masterpieces that celebrate your unique beauty and style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          <div className="bg-card p-6 md:p-8 rounded-xl shadow-elegant hover-lift text-center group">
            <div className="w-16 h-16 bg-primary-soft group-hover:bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110">
              <Scissors className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-3">Expert Tailoring</h3>
            <p className="text-sm md:text-base text-muted-foreground">
              Precision cuts and perfect fits, crafted with years of expertise and attention to every detail.
            </p>
          </div>

          <div className="bg-card p-6 md:p-8 rounded-xl shadow-elegant hover-lift text-center group">
            <div className="w-16 h-16 bg-primary-soft group-hover:bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110">
              <Sparkles className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-3">Creative Design</h3>
            <p className="text-sm md:text-base text-muted-foreground">
              Original designs that blend timeless elegance with contemporary fashion trends.
            </p>
          </div>

          <div className="bg-card p-6 md:p-8 rounded-xl shadow-elegant hover-lift text-center group">
            <div className="w-16 h-16 bg-primary-soft group-hover:bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110">
              <Ruler className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
            </div>
            <h3 className="text-lg md:text-xl font-semibold mb-3">Custom Patterns</h3>
            <p className="text-sm md:text-base text-muted-foreground">
              Bespoke patterns designed specifically for your measurements and preferences.
            </p>
          </div>
        </div>

        <div className="mt-12 md:mt-16 max-w-3xl mx-auto text-center px-4">
          <blockquote className="text-xl md:text-2xl lg:text-3xl font-serif italic text-primary">
            "Every stitch tells a story of style and confidence."
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default About;

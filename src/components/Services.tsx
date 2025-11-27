import { Shirt, Wand2, PenTool } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Shirt,
      title: "Custom Clothing Design",
      description: "From concept to creation, we design unique garments that reflect your personal style and vision. Each piece is thoughtfully crafted to make you feel confident and beautiful.",
    },
    {
      icon: Wand2,
      title: "Tailoring & Alterations",
      description: "Expert alterations and tailoring services to ensure the perfect fit. We work with precision to transform any garment into a piece that fits you flawlessly.",
    },
    {
      icon: PenTool,
      title: "Pattern Making",
      description: "Professional pattern making and creative sewing solutions for all your fashion needs. We bring your ideas to life with technical expertise and artistic flair.",
    },
  ];

  return (
    <section id="services" className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-foreground px-4">
            Our Services
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground px-4">
            Comprehensive fashion services tailored to bring your style dreams to reality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="border-2 hover:border-primary transition-all duration-300 hover-lift bg-card group overflow-hidden"
            >
              <CardContent className="p-6 md:p-8">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-6 shadow-glow group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl md:text-2xl font-semibold mb-4 text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

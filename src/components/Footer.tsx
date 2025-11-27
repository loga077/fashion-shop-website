import { Instagram, Facebook, MessageCircle } from "lucide-react";
import pfcLogo from "@/assets/pfc-logo.jpg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-gradient-hero border-t border-border py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <img 
                src={pfcLogo} 
                alt="PFC Logo" 
                className="w-12 h-12 md:w-14 md:h-14 rounded-full shadow-md"
              />
              <h3 className="text-lg md:text-xl font-bold text-foreground">
                Pavi's Fashion Curves
              </h3>
            </div>
            <p className="text-sm md:text-base text-muted-foreground italic">
              Stitching Style, Shaping Confidence
            </p>
          </div>

          <div className="text-center">
            <h4 className="font-semibold mb-4 text-foreground text-sm md:text-base">Quick Links</h4>
            <nav className="space-y-2 flex flex-col items-center">
              <button 
                onClick={() => scrollToSection("about")}
                className="block text-muted-foreground hover:text-primary story-link transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="block text-muted-foreground hover:text-primary story-link transition-colors"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection("gallery")}
                className="block text-muted-foreground hover:text-primary story-link transition-colors"
              >
                Gallery
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="block text-muted-foreground hover:text-primary story-link transition-colors"
              >
                Contact
              </button>
            </nav>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-semibold mb-4 text-foreground text-sm md:text-base">Connect With Us</h4>
            <div className="flex gap-3 md:gap-4 justify-center md:justify-start">
              <a
                href="https://www.instagram.com/pfcwc?igsh=MTNpYW85dmo1a3dyYQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-soft hover:bg-primary rounded-full flex items-center justify-center transition-colors group"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61558704494927&mibextid=ZbWKwL"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-soft hover:bg-primary rounded-full flex items-center justify-center transition-colors group"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
              </a>
              <a
                href="https://whatsapp.com/channel/0029VafkMLv72WU16PZ4W747"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary-soft hover:bg-primary rounded-full flex items-center justify-center transition-colors group"
                aria-label="Chat with us on WhatsApp"
              >
                <MessageCircle className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 md:pt-8 text-center text-sm md:text-base text-muted-foreground">
          <p>© {currentYear} Pavi's Fashion Curves. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

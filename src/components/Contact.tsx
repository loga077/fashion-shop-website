import { Button } from "@/components/ui/button";
import { Mail, Instagram, MessageCircle, FileText } from "lucide-react";

const Contact = () => {
  const handleGoogleFormClick = () => {
    // Replace this URL with your actual Google Form URL
    window.open("https://forms.google.com/", "_blank");
  };

  return (
    <section id="contact" className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-foreground">
            Get in Touch
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground px-4">
            Ready to create your dream wardrobe? Let's bring your vision to life
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="space-y-6 md:space-y-8 mb-12">
            <div className="text-center">
              <h3 className="text-xl md:text-2xl font-semibold mb-6 md:mb-8">Contact Us</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
                <a 
                  href="mailto:pavisfashioncurves@gmail.com"
                  className="flex flex-col items-center gap-3 p-4 md:p-6 bg-card rounded-lg hover:bg-primary-soft transition-all duration-300 group shadow-md hover:shadow-elegant"
                >
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-primary-soft group-hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                    <Mail className="w-6 h-6 md:w-7 md:h-7 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-sm md:text-base mb-1">Email</p>
                    <p className="text-xs md:text-sm text-muted-foreground break-all">pavisfashioncurves@gmail.com</p>
                  </div>
                </a>

                <a 
                  href="https://whatsapp.com/channel/0029VafkMLv72WU16PZ4W747" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-3 p-4 md:p-6 bg-card rounded-lg hover:bg-primary-soft transition-all duration-300 group shadow-md hover:shadow-elegant"
                >
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-primary-soft group-hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                    <MessageCircle className="w-6 h-6 md:w-7 md:h-7 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-sm md:text-base mb-1">WhatsApp</p>
                    <p className="text-xs md:text-sm text-muted-foreground">Quick chat</p>
                  </div>
                </a>

                <a 
                  href="https://www.instagram.com/pfcwc?igsh=MTNpYW85dmo1a3dyYQ==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-3 p-4 md:p-6 bg-card rounded-lg hover:bg-primary-soft transition-all duration-300 group shadow-md hover:shadow-elegant"
                >
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-primary-soft group-hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                    <Instagram className="w-6 h-6 md:w-7 md:h-7 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-sm md:text-base mb-1">Instagram</p>
                    <p className="text-xs md:text-sm text-muted-foreground">@pavisfashioncurves</p>
                  </div>
                </a>

                <button
                  onClick={handleGoogleFormClick}
                  className="flex flex-col items-center gap-3 p-4 md:p-6 bg-card rounded-lg hover:bg-primary-soft transition-all duration-300 group shadow-md hover:shadow-elegant"
                >
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-primary-soft group-hover:bg-primary rounded-full flex items-center justify-center transition-colors">
                    <FileText className="w-6 h-6 md:w-7 md:h-7 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-sm md:text-base mb-1">Inquiry Form</p>
                    <p className="text-xs md:text-sm text-muted-foreground">Fill our form</p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mt-8 md:mt-12">
            <Button 
              onClick={handleGoogleFormClick}
              variant="hero" 
              size="lg" 
              className="w-full sm:w-auto px-8 md:px-12 py-5 md:py-6 text-base md:text-lg shadow-glow"
            >
              <FileText className="mr-2 w-5 h-5" />
              Open Inquiry Form
            </Button>
            <p className="text-xs md:text-sm text-muted-foreground mt-4 px-4">
              Click to fill out our detailed Google Form with your design requirements
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

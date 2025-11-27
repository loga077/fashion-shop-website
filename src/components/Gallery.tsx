import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallerySchool from "@/assets/gallery-school.jpg";
import galleryAari from "@/assets/gallery-aari.jpg";
import galleryCasual from "@/assets/gallery-casual.jpg";
import galleryTraditional from "@/assets/gallery-traditional.jpg";
import galleryFormal from "@/assets/gallery-formal.jpg";
import galleryParty from "@/assets/gallery-party.jpg";

const Gallery = () => {
  const images = [
    {
      src: gallery1,
      alt: "Elegant hot pink evening gown with flowing silhouette",
      title: "Evening Elegance",
      category: "Evening Wear"
    },
    {
      src: galleryTraditional,
      alt: "Traditional saree blouse with intricate embroidery",
      title: "Traditional Beauty",
      category: "Ethnic Wear"
    },
    {
      src: galleryAari,
      alt: "Exquisite aari work embroidery with floral patterns",
      title: "Aari Work Artistry",
      category: "Embroidery"
    },
    {
      src: gallerySchool,
      alt: "Professional school uniform with blazer and pleated skirt",
      title: "School Uniforms",
      category: "Uniforms"
    },
    {
      src: gallery2,
      alt: "Tailored blush pink blazer ensemble",
      title: "Professional Chic",
      category: "Formal Wear"
    },
    {
      src: galleryParty,
      alt: "Designer party wear with sequins and beadwork",
      title: "Party Glamour",
      category: "Party Wear"
    },
    {
      src: galleryCasual,
      alt: "Elegant casual summer dress with floral details",
      title: "Casual Elegance",
      category: "Casual Wear"
    },
    {
      src: galleryFormal,
      alt: "Stylish office pantsuit in cream tones",
      title: "Corporate Style",
      category: "Business Wear"
    },
    {
      src: gallery3,
      alt: "Exquisite wedding dress with lace details",
      title: "Bridal Beauty",
      category: "Bridal Wear"
    },
  ];

  return (
    <section id="gallery" className="py-16 md:py-20 bg-gradient-soft">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-foreground px-4">
            Our Creations
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-muted-foreground px-4">
            A glimpse into our portfolio of bespoke designs and custom creations
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {images.map((image, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-xl shadow-elegant hover:shadow-glow transition-all duration-500 hover-lift"
            >
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-start justify-end p-6">
                <p className="text-xs font-medium text-primary-foreground/90 mb-1 uppercase tracking-wider">
                  {image.category}
                </p>
                <h3 className="text-xl md:text-2xl font-bold text-primary-foreground">
                  {image.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 md:mt-12 text-center px-4">
          <p className="text-xs md:text-sm text-muted-foreground italic">
            #FashionDesign #WomenEmpowerment #CreativeSewing #CustomPatterns #PFCLooks #DesignWithPassion
          </p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;

import office1 from "@/assets/5.jpg";
import office2 from "@/assets/4.jpg";
import office3 from "@/assets/1.jpg";
import office4 from "@/assets/2.jpg";

const Gallery = () => {
  const images = [
    { src: office1, alt: "Modern Office Space 1" },
    { src: office2, alt: "Co-working Area" },
    { src: office3, alt: "Meeting Room" },
    { src: office4, alt: "Executive Office" },
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Our Office Spaces
          </h2>
          <p className="text-lg text-muted-foreground">
            Fully furnished, professional office spaces in Karama with 24/7 access
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-card hover:shadow-hover transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-primary-foreground font-heading font-semibold text-xl p-6">
                  {image.alt}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground mb-4">
            Located in Karama, just 1 minute from ADCB Metro Station
          </p>
          <p className="text-xl font-semibold text-primary">
            24/7 Access Available
          </p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;

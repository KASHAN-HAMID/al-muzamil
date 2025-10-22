import { Building2, Target, Users, Award } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Building2,
      title: "Dubai-Based",
      description: "Located in the heart of Karama, 1 minute from ADCB Metro Station",
    },
    {
      icon: Target,
      title: "Complete Solutions",
      description: "One-stop shop for all your business management needs",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Professional support for smooth business operations",
    },
    {
      icon: Award,
      title: "Affordable Pricing",
      description: "Quality services at competitive rates",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            About Al Muzamil Management Services
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Al Muzamil Management Services is a Dubai-based business solution provider offering complete support for company setup, document processing, PRO services, and office management. We aim to make your business journey simple, fast, and affordable.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl p-6 shadow-card hover:shadow-hover transition-all duration-300 border border-border hover:border-primary animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-gradient-blue rounded-lg w-14 h-14 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

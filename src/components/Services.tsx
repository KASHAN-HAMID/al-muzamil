import { Building, FileCheck, Users, Home, FileText, Briefcase, UserCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Building,
      title: "Business Setup in Dubai",
      description: "Complete assistance with company registration and setup. We handle all paperwork and guide you through the entire process.",
    },
    {
      icon: FileCheck,
      title: "Trade License Renewal",
      description: "Fast and affordable license renewal solutions. Never miss a deadline with our timely renewal services.",
    },
    {
      icon: Users,
      title: "PRO Services",
      description: "Complete PRO work including document clearance, approvals, and government liaison services.",
    },
    {
      icon: FileText,
      title: "Ejari Services",
      description: "Quick and reliable Ejari registration available at competitive prices. Hassle-free documentation.",
    },
    {
      icon: Home,
      title: "Office Space Rental",
      description: "Fully furnished office spaces in Karama, just 1 minute from ADCB Metro Station with 24/7 access.",
    },
    {
      icon: UserCheck,
      title: "Visa & Documentation",
      description: "Assistance with residence and employment visa processing. Complete documentation support.",
    },
    {
      icon: Briefcase,
      title: "Business Consultation",
      description: "Expert guidance for smooth business operations in Dubai. Strategic planning and advisory services.",
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive business solutions tailored to your needs in Dubai
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-hover transition-all duration-300 border-border hover:border-primary animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CardHeader>
                <div className="bg-gradient-blue rounded-lg w-14 h-14 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl font-heading text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-muted-foreground mb-4">
                  {service.description}
                </CardDescription>
                <Button
                  onClick={scrollToContact}
                  variant="link"
                  className="text-primary font-semibold p-0 h-auto hover:underline"
                >
                  Learn More →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-gradient-blue text-primary-foreground font-semibold text-lg px-8 hover:shadow-hover transition-all duration-300"
          >
            Get Started Today
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;

import { Building2, Shield, Award } from "lucide-react";
import aboutImage from "@/assets/about-facility.jpg";

const AboutSection = () => {
  const features = [
    {
      icon: Building2,
      title: "State-of-the-Art Facility",
      description: "Modern manufacturing infrastructure with latest technology",
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Rigorous testing and quality control at every stage",
    },
    {
      icon: Award,
      title: "Industry Leader",
      description: "Trusted by thousands for premium uPVC solutions",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Crystal Glow Industries
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We are a leading manufacturer, supplier, and exporter of premium uPVC profiles, windows, and doors.
            Our commitment to excellence and innovation drives us to deliver superior products that enhance your spaces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src={aboutImage}
              alt="Manufacturing Facility"
              className="rounded-lg shadow-brand w-full"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-foreground">
              Manufacturing Excellence Since Inception
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Crystal Glow Industries specializes in high-quality uPVC windows, doors, and profiles designed 
              for durability and aesthetic appeal. Our products are engineered to withstand various climate 
              conditions while maintaining energy efficiency and security.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With cutting-edge technology and skilled craftsmanship, we ensure every product meets international 
              standards and exceeds customer expectations.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-lg shadow-card hover:shadow-glow transition-all duration-300"
            >
              <feature.icon className="h-12 w-12 text-primary mb-4" />
              <h4 className="text-xl font-bold mb-2 text-card-foreground">
                {feature.title}
              </h4>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

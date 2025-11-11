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
    <section id="about" className="py-24 bg-gradient-accent relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gradient leading-tight">
            Crystal Glow Industries
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We are a leading manufacturer, supplier, and exporter of premium uPVC profiles, windows, and doors.
            Our commitment to excellence and innovation drives us to deliver superior products that enhance your spaces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20 animate-slide-up">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-primary rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 blur-xl" />
            <img
              src={aboutImage}
              alt="Manufacturing Facility"
              className="rounded-2xl shadow-elevated w-full relative z-10 transform group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
          <div className="space-y-8">
            <h3 className="text-4xl font-bold text-foreground leading-tight">
              Manufacturing Excellence Since Inception
            </h3>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Crystal Glow Industries specializes in high-quality uPVC windows, doors, and profiles designed 
              for durability and aesthetic appeal. Our products are engineered to withstand various climate 
              conditions while maintaining energy efficiency and security.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              With cutting-edge technology and skilled craftsmanship, we ensure every product meets international 
              standards and exceeds customer expectations.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card p-10 rounded-2xl shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-3 group animate-scale-in border border-border/50"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="bg-gradient-primary p-4 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform duration-300 shadow-brand">
                <feature.icon className="h-8 w-8 text-primary-foreground" />
              </div>
              <h4 className="text-2xl font-bold mb-3 text-card-foreground">
                {feature.title}
              </h4>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

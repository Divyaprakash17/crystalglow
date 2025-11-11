import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Handshake, Users, TrendingUp, Award } from "lucide-react";

const BusinessWithUs = () => {
  const benefits = [
    {
      icon: Handshake,
      title: "Trusted Partnership",
      description: "Build long-term relationships with competitive pricing and reliable supply.",
    },
    {
      icon: Users,
      title: "Dealer Network",
      description: "Join our extensive network of authorized dealers across the region.",
    },
    {
      icon: TrendingUp,
      title: "Growth Support",
      description: "Get marketing materials, training, and technical support for your business.",
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Premium products backed by certifications and comprehensive warranties.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="pt-32 pb-24 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient leading-tight">
              Partner With Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Join Crystal Glow's growing network of dealers and partners. Together, we can bring 
              premium uPVC solutions to more customers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 group animate-scale-in border border-border/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-gradient-primary p-4 rounded-xl inline-block mb-5 group-hover:scale-110 transition-transform duration-300 shadow-brand">
                  <benefit.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-card-foreground">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto bg-card p-10 rounded-2xl shadow-elevated border border-border/50 animate-slide-up">
            <h3 className="text-3xl font-bold mb-8 text-center text-gradient">
              Become a Partner
            </h3>
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Company Name
                  </label>
                  <Input placeholder="Your company name" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Contact Person
                  </label>
                  <Input placeholder="Full name" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Email
                  </label>
                  <Input type="email" placeholder="company@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Phone
                  </label>
                  <Input type="tel" placeholder="+91 1234567890" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Business Type
                </label>
                <Input placeholder="e.g., Retailer, Distributor, Contractor" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Tell us about your business
                </label>
                <Textarea
                  placeholder="Share your business details, experience, and why you'd like to partner with us..."
                  rows={5}
                />
              </div>
              <Button className="w-full bg-gradient-primary hover:shadow-brand transition-all duration-300 shadow-sm hover:scale-[1.02] py-6 text-base font-semibold">
                Submit Partnership Request
              </Button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BusinessWithUs;

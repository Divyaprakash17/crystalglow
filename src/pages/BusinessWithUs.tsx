import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Building2, Wrench, CheckCircle, Users } from "lucide-react";

const BusinessWithUs = () => {
  const benefits = [
    {
      icon: Building2,
      title: "State-of-the-Art Facility",
      description: "Advanced manufacturing with cutting-edge technology for superior quality products.",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=300&fit=crop",
    },
    {
      icon: Wrench,
      title: "Quality Assurance",
      description: "Rigorous testing and quality control at every stage of production.",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop",
    },
    {
      icon: CheckCircle,
      title: "Industry Leader",
      description: "70+ franchises PAN India with proven track record of excellence.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    },
    {
      icon: Users,
      title: "Dealer Network",
      description: "Join our extensive network of authorized dealers across the region.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="pt-32 pb-24 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient leading-tight">
              Business With Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              With a fabrication network of over 70 franchise PAN India, Crystal Glow is looking forward to expand its network across India and abroad. uPVC Window, door and pre-fab is the most upcoming concept in construction technology, a uPVC fabrication unit can be a great idea to invest for interested entrepreneurs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl shadow-soft text-center hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 group animate-scale-in border border-border/50 overflow-hidden flex flex-col"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-5 rounded-xl overflow-hidden h-40 w-full">
                  <img
                    src={benefit.image}
                    alt={benefit.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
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
              Crystal Glow
            </h3>
            <form className="space-y-8">
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Name of Contact Person:*
                </label>
                <Input placeholder="Full name" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Email:*
                </label>
                <Input type="email" placeholder="your@email.com" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Tel. No. / Cell No.:*
                </label>
                <Input type="tel" placeholder="+91 " required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Address / City / Location:*
                </label>
                <Input placeholder="Your location" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Subject:*
                </label>
                <Input placeholder="Subject" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Select a country
                </label>
                <select className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="">Select a country</option>
                  <option value="India">India</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Requirements Details:*
                </label>
                <Textarea
                  placeholder="Enter your requirements details..."
                  rows={5}
                  required
                />
              </div>
              <Button className="w-full bg-gradient-primary hover:shadow-brand transition-all duration-300 shadow-sm hover:scale-[1.02] py-6 text-base font-semibold">
                Submit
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

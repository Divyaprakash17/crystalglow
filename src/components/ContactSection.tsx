import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: "+91 1234567890",
    },
    {
      icon: Mail,
      title: "Email Us",
      details: "info@crystalglow.com",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "Industrial Area, City, Country",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gradient leading-tight">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Have a question or want to request a quote? We're here to help!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {contactInfo.map((item, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-2xl shadow-soft text-center hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 group animate-scale-in border border-border/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-gradient-primary p-4 rounded-xl inline-block mb-5 group-hover:scale-110 transition-transform duration-300 shadow-brand">
                <item.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-card-foreground">
                {item.title}
              </h3>
              <p className="text-muted-foreground">{item.details}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto bg-card p-10 rounded-2xl shadow-elevated border border-border/50 animate-slide-up">
          <form className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Name
                </label>
                <Input placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Email
                </label>
                <Input type="email" placeholder="your@email.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-card-foreground">
                Phone
              </label>
              <Input type="tel" placeholder="+91 1234567890" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-card-foreground">
                Message
              </label>
              <Textarea
                placeholder="Tell us about your requirements..."
                rows={5}
              />
            </div>
            <Button className="w-full bg-gradient-primary hover:shadow-brand transition-all duration-300 shadow-sm hover:scale-[1.02] py-6 text-base font-semibold">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

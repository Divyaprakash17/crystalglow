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
    <section id="contact" className="py-20 bg-gradient-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have a question or want to request a quote? We're here to help!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((item, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-lg shadow-card text-center hover:shadow-glow transition-all"
            >
              <item.icon className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-card-foreground">
                {item.title}
              </h3>
              <p className="text-muted-foreground">{item.details}</p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto bg-card p-8 rounded-lg shadow-brand">
          <form className="space-y-6">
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
            <Button className="w-full bg-gradient-primary hover:opacity-90">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

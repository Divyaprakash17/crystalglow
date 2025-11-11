import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, Clock, CheckCircle } from "lucide-react";

const GetQuote = () => {
  const features = [
    {
      icon: Calculator,
      title: "Free Estimation",
      description: "Get accurate pricing for your project at no cost",
    },
    {
      icon: Clock,
      title: "Quick Response",
      description: "Receive your quote within 24 hours",
    },
    {
      icon: CheckCircle,
      title: "No Obligation",
      description: "Compare and decide at your own pace",
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="pt-32 pb-24 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient leading-tight">
              Get Your Free Quote
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Tell us about your project and we'll provide you with a detailed, competitive quote 
              tailored to your specific needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl shadow-soft text-center hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 group animate-scale-in border border-border/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-gradient-primary p-4 rounded-xl inline-block mb-5 group-hover:scale-110 transition-transform duration-300 shadow-brand">
                  <feature.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-bold mb-3 text-card-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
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
                  <Input placeholder="Your full name" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Phone
                  </label>
                  <Input type="tel" placeholder="+91 1234567890" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Email
                  </label>
                  <Input type="email" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Product Type
                  </label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select product" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sliding">Sliding Windows</SelectItem>
                      <SelectItem value="casement">Casement Windows</SelectItem>
                      <SelectItem value="combination">Combination Windows</SelectItem>
                      <SelectItem value="door">uPVC Doors</SelectItem>
                      <SelectItem value="multiple">Multiple Products</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Approximate Quantity
                  </label>
                  <Input placeholder="e.g., 5 windows" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-card-foreground">
                    Location
                  </label>
                  <Input placeholder="City, State" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Project Details
                </label>
                <Textarea
                  placeholder="Describe your requirements, dimensions, colors, or any special features you need..."
                  rows={5}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-card-foreground">
                  Timeline
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="When do you need it?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="urgent">Within 2 weeks</SelectItem>
                    <SelectItem value="month">Within a month</SelectItem>
                    <SelectItem value="flexible">Flexible timeline</SelectItem>
                    <SelectItem value="planning">Just planning</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="w-full bg-gradient-primary hover:shadow-brand transition-all duration-300 shadow-sm hover:scale-[1.02] py-6 text-base font-semibold">
                Request Quote
              </Button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GetQuote;

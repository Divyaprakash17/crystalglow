import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroCarousel />
      
      {/* Welcome Section */}
      <section className="py-24 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 text-gradient leading-tight">
              Welcome to Crystal Glow
            </h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              Your trusted partner in premium uPVC windows and doors manufacturing. 
              We combine cutting-edge technology with exceptional craftsmanship to deliver 
              products that enhance your spaces with elegance and durability.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/products">
                <Button className="bg-gradient-primary hover:shadow-brand transition-all duration-300 shadow-sm hover:scale-105">
                  Explore Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/get-quote">
                <Button variant="outline" className="hover:shadow-soft transition-all duration-300 hover:scale-105">
                  Get a Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;

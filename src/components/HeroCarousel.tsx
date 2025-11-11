import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: hero1,
      title: "Premium uPVC Windows & Doors",
      description: "Manufacturing excellence with quality that lasts a lifetime",
    },
    {
      image: hero2,
      title: "Energy Efficient Solutions",
      description: "Specially designed for all climate conditions",
    },
    {
      image: hero3,
      title: "Modern Design & Durability",
      description: "Transform your spaces with our innovative products",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-hero z-10" />
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 z-20 flex items-center justify-center">
            <div className="container mx-auto px-4 text-center text-primary-foreground">
              <h1 className="text-5xl md:text-7xl font-bold mb-8 animate-fade-in drop-shadow-2xl leading-tight">
                {slide.title}
              </h1>
              <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto font-light drop-shadow-lg leading-relaxed">
                {slide.description}
              </p>
              <Button
                size="lg"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/95 shadow-2xl hover:shadow-glow hover:scale-105 transition-all duration-300 px-10 py-6 text-lg font-semibold"
              >
                Explore Products
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 bg-background/10 backdrop-blur-md hover:bg-background/30 text-primary-foreground p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-2xl"
      >
        <ChevronLeft className="h-7 w-7" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 bg-background/10 backdrop-blur-md hover:bg-background/30 text-primary-foreground p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-2xl"
      >
        <ChevronRight className="h-7 w-7" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? "bg-primary-foreground w-8"
                : "bg-primary-foreground/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import productSliding from "@/assets/product-sliding.jpg";
import productCasement from "@/assets/product-casement.jpg";
import productDoor from "@/assets/product-door.jpg";
import productCombination from "@/assets/product-combination.jpg";

const ProductsSection = () => {
  const products = [
    {
      title: "uPVC Sliding Windows",
      description: "Smooth operation with excellent space-saving design. Perfect for modern homes and offices.",
      image: productSliding,
    },
    {
      title: "uPVC Casement Windows",
      description: "Classic design with superior ventilation. Opens inward or outward according to your preference.",
      image: productCasement,
    },
    {
      title: "uPVC Doors",
      description: "Elegant and secure door solutions combining aesthetics with functionality.",
      image: productDoor,
    },
    {
      title: "Combination Windows",
      description: "Versatile window systems tailored to meet specific architectural requirements.",
      image: productCombination,
    },
  ];

  return (
    <section id="products" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-accent opacity-50" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-gradient leading-tight">
            Our Products
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive range of premium uPVC windows and doors engineered for excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transform group-hover:scale-125 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <ArrowRight className="h-8 w-8 mb-2" />
                </div>
              </div>
              <div className="p-7">
                <h3 className="text-xl font-bold mb-3 text-card-foreground group-hover:text-primary transition-colors duration-300">
                  {product.title}
                </h3>
                <p className="text-muted-foreground mb-5 line-clamp-2 leading-relaxed text-sm">
                  {product.description}
                </p>
                <Button
                  variant="ghost"
                  className="group-hover:text-primary transition-colors p-0 font-semibold text-sm"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;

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
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Our Products
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our comprehensive range of premium uPVC windows and doors
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-card rounded-lg overflow-hidden shadow-card hover:shadow-brand transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-card-foreground">
                  {product.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {product.description}
                </p>
                <Button
                  variant="ghost"
                  className="group-hover:text-primary transition-colors p-0"
                >
                  View Details
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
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

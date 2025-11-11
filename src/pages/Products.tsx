import Header from "@/components/Header";
import ProductsSection from "@/components/ProductsSection";
import Footer from "@/components/Footer";

const Products = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-24">
        <ProductsSection />
      </div>
      <Footer />
    </div>
  );
};

export default Products;

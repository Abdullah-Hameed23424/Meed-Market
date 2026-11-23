import CategorySection from "../components/CategorySection";
import HeroPanel from "../components/HeroPanel";
import ProductsSection from "../components/ProductsSection";

function Home() {
  return (
    <div className="container">
      <HeroPanel />

      <CategorySection />

      <ProductsSection />
    </div>
  );
}

export default Home;

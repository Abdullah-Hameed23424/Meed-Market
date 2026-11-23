import ProductCard from "../../../shared/components/ui/ProductCard";
import SectionTitleAndDescription from "./SectionTitleAndDescription";

// product images
import p1 from "../../../assets/images/products/p-1.png";
import p2 from "../../../assets/images/products/p-2.png";
import p3 from "../../../assets/images/products/p-3.png";
import p4 from "../../../assets/images/products/p-4.png";

function ProductsSection() {
  return (
    <article className="category-section pb-13">
      <SectionTitleAndDescription
        title={"Trending right now"}
        description={"Customer favorites worth a closer look"}
      />

      <div className="products pt-5 flex gap-6 justify-stretch">
        <ProductCard
          category={"Home & Living"}
          productName={"Everyday Ceramic Set"}
          price={"$38.00"}
          imgUrl={p4}
          review={"4.8"}
        />
        <ProductCard
          category={"TECH"}
          productName={"Wireless Headphones"}
          price={"$89.00"}
          imgUrl={p3}
          review={"4.8"}
        />
        <ProductCard
          category={"Home & Living"}
          productName={"Minimal Desk Lamp"}
          price={"$54.00"}
          imgUrl={p2}
          review={"4.8"}
        />
        <ProductCard
          category={"ACCESSORIES"}
          productName={"Canvas Daily Tote"}
          price={"$29.00"}
          imgUrl={p1}
          review={"4.8"}
        />
      </div>
    </article>
  );
}

export default ProductsSection;

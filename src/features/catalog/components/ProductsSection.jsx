import ProductCard from "../../../shared/components/ui/ProductCard";

// product images
import p1 from "../../../assets/images/products/p-1.png";
import p2 from "../../../assets/images/products/p-2.png";
import p3 from "../../../assets/images/products/p-3.png";
import p4 from "../../../assets/images/products/p-4.png";
import p5 from "../../../assets/images/products/p-5.png";
import p6 from "../../../assets/images/products/p-6.png";
import p7 from "../../../assets/images/products/p-7.png";
import p8 from "../../../assets/images/products/p-8.png";

function ProductsSection() {
  return (
    <div className="pt-7">
      <p className="product-count text-sm text-[#607268]">
        Showing 24 products
      </p>

      <div className="products py-5 grid grid-cols-4 gap-6 justify-stretch">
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
        <ProductCard
          category={"Home & Living"}
          productName={"Soft Knit Throw"}
          price={"$62.00"}
          imgUrl={p5}
          review={"4.8"}
        />
        <ProductCard
          category={"WELLNESS"}
          productName={"Smart Bottle"}
          price={"$34.00"}
          imgUrl={p6}
          review={"4.8"}
        />
        <ProductCard
          category={"ACCESSORIES"}
          productName={"Travel Organizer"}
          price={"$24.00"}
          imgUrl={p7}
          review={"4.8"}
        />
        <ProductCard
          category={"TECH"}
          productName={"Compact Speaker"}
          price={"$72.00"}
          imgUrl={p8}
          review={"4.8"}
        />
      </div>
    </div>
  );
}

export default ProductsSection;

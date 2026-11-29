import { useNavigate } from "react-router";
import Review from "./Review";

function ProductCard({ imgUrl, category, productName, price, review }) {
  const navigate = useNavigate();

  function handleProductClick(product) {
    const slug = product.title.replaceAll(" ", "-");

    navigate(`/shop/${product.id}/${slug}`);
  }

  return (
    <div
      onClick={() =>
        handleProductClick({
          id: 15,
          title: "Everyday Ceramic Set",
        })
      }
      className="border border-solid border-[#E3E9E2] p-2.5 rounded-xl hover:scale-110 transition duration-300"
    >
      <img src={imgUrl} alt={productName} className="h-52.5" />

      <p className="category text-[10px] text-[#607268] uppercase tracking-widest pt-4.5">
        {category}
      </p>

      <h4 className="product-name pt-2.5 text-primary font-semibold">
        {productName}
      </h4>

      <div className="price-review flex justify-between items-center mt-4.5">
        <h3 className="price  font-bold text-primary text-[18px]">{price}</h3>

        <Review review={review} />
      </div>
    </div>
  );
}

export default ProductCard;

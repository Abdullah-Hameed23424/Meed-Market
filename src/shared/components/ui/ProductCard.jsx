import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

function ProductCard({ imgUrl, category, productName, price, review }) {
  return (
    <div className="border border-solid border-[#E3E9E2] p-2.5 rounded-xl">
      <img src={imgUrl} alt={productName} className="h-52.5" />

      <p className="category text-[10px] text-[#607268] uppercase tracking-widest pt-4.5">
        {category}
      </p>

      <h4 className="product-name pt-2.5 text-primary font-semibold">
        {productName}
      </h4>

      <div className="price-review flex justify-between items-center mt-4.5">
        <h3 className="price  font-bold text-primary text-[18px]">{price}</h3>

        <div className="review flex gap-2 text-[11px] text-[#886322]">
          <div className="stars">
            <FontAwesomeIcon icon={faStar} />
            <FontAwesomeIcon icon={faStar} />
            <FontAwesomeIcon icon={faStar} />
            <FontAwesomeIcon icon={faStar} />
            <FontAwesomeIcon icon={faStar} />
          </div>
          {review}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;

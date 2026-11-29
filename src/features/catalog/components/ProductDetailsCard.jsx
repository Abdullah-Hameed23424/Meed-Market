import { useState } from "react";
import Review from "../../../shared/components/ui/Review";

function ProductDetailsCard() {
  const [quantity, setQuantity] = useState(0);

  function increaseQuantity() {
    setQuantity((prevQuantity) => prevQuantity + 1);
  }

  function decreaseQuantity() {
    setQuantity((prevQuantity) => (prevQuantity > 0 ? prevQuantity - 1 : 0));
  }

  return (
    <div className="product-details-card">
      <p className="product-category text-primary text-[11px] mt-26.5 font-bold tracking-widest">
        HOME & LIVING
      </p>

      <h3 className="product-title text-primary text-5xl pt-6 font-bold tracking-tighter">
        Everyday Ceramic Set
      </h3>

      <div className="product-reviews text-[#886322] flex items-center gap-2 mt-19.5">
        <Review review="4.5 out of 5 stars" fontSize="text-sm" />· 126 reviews
      </div>

      <h4 className="product-price text-primary text-4xl font-bold mt-6">
        $38.00
      </h4>

      <p className="product-description mt-6.5 text-[16px] text-[#607268] leading-8">
        A timeless ceramic set designed for slow mornings and everyday moments.
        Minimal, durable, and easy to love.
      </p>

      <hr className="mt-7 border-[#DEE6DC]" />

      <div className="color">
        <p className="label text-[#607268] tracking-widest uppercase mt-8.5">
          Color
        </p>
        <div className="color-swatch w-11 h-11 rounded-full bg-[E8DBC9] border-2 border-primary mt-4"></div>
      </div>

      <div className="quantity">
        <p className="label text-[#607268] tracking-widest uppercase mt-8.5">
          QUANTITY
        </p>
        <div className="quantity-value mt-4.25 w-[142px] h-[52px] border border-[#E3E9E2] rounded-lg flex justify-around items-center">
          <button
            onClick={decreaseQuantity}
            className="quantity-btn text-3xl p-4 cursor-pointer "
          >
            -
          </button>
          <span className="text-xl">{quantity}</span>
          <button
            onClick={increaseQuantity}
            className="quantity-btn text-3xl p-4 cursor-pointer"
          >
            +
          </button>
        </div>
      </div>

      <div className="btns flex justify-between items-center gap-4">
        <button className="btn-primary mt-8 h-[56px]! flex-2">
          Add to Cart
        </button>
        <button className=" btn-secondary mt-8 h-[56px]! flex-1 ">
          ♡ Save item
        </button>
      </div>

      <div className="shipping-note mt-9 flex gap-4 text-[13px] font-medium text-[#52695D]">
        <span>✓ Free shipping over $75</span>
        <span>✓ Easy 30-day returns</span>
      </div>
    </div>
  );
}

export default ProductDetailsCard;

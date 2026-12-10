import QuantityController from "./QuantityController";

function CartItem({
  productName,
  productCategory,
  productPrice,
  productImage,
}) {
  return (
    <div className="flex gap-7 items-start">
      <img
        src={productImage}
        alt=""
        className="flex-1 w-[176px] h-[196px] object-cover rounded-[20px]"
      />
      <div className="cart-item-info flex-4">
        <h4 className="font-bold text-[21px] text-primary">{productName}</h4>
        <p className="text-tertiary font-inter-thin text-sm mt-3">
          {productCategory}
        </p>
        <p className="text-primary font-semibold text-[22px] mt-6.5">
          ${productPrice.toFixed(2)}
        </p>
        <QuantityController />
      </div>
      <div className="cart-item-actions flex-1 text-end">
        <button className="btn-primary">Remove</button>
      </div>
    </div>
  );
}
export default CartItem;

import p3 from "../../../assets/images/products/p-3.png";
import p4 from "../../../assets/images/products/p-4.png";
import CartItem from "./CartItem";

function CartItemsPanel() {
  return (
    <div className="card mt-11 rounded-[20px] bg-white border border-[#E3E9E2] p-8 flex-2">
      <CartItem
        productName="Everyday Ceramic Set"
        productCategory="Home & Living3"
        productPrice={38.0}
        productImage={p4}
      />

      <hr className="my-6 border-[#E3E9E2]" />

      <CartItem
        productName="Wireless Headphones"
        productCategory="Tech"
        productPrice={89.0}
        productImage={p3}
      />
    </div>
  );
}

export default CartItemsPanel;

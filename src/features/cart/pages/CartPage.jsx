import { Link } from "react-router";
import Breadcrumbs from "../components/Breadcrumbs";
import CartItemsPanel from "../components/CartitemsPanel";
import OrderSummary from "../components/OrderSummary";

function CartPage() {
  return (
    <article className="cart">
      <div className="container">
        <Breadcrumbs />
        <h3 className="cart-heading font-bold text-primary text-5xl mt-6">
          Your shopping cart
        </h3>

        <p className="cart-subtitle text-tertiary mt-4.5 font-inter-thin text-[16px]">
          You have 2 lovely finds waiting for you.
        </p>

        <div className="panel flex gap-9">
          <CartItemsPanel />
          <OrderSummary />
        </div>

        <Link
          to="/shop"
          className="continue-shopping text-[15px] font-bold text-primary mt-12 block"
        >
          ← Continue shopping
        </Link>
      </div>
    </article>
  );
}

export default CartPage;

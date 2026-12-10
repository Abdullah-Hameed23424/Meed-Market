import { useState } from "react";

function QuantityController() {
  const [quantity, setQuantity] = useState(1);

  function handleIncrement() {
    setQuantity((prevQuantity) => prevQuantity + 1);
  }

  function handleDecrement() {
    setQuantity((prevQuantity) => (prevQuantity > 1 ? prevQuantity - 1 : 1));
  }

  return (
    <div className="text-primary text-lg cart-item-quantity flex bg-[#F3F6F0] w-[140px] h-[42px] rounded-[9px] mt-5.5 items-center justify-between px-4 border border-[#E3E9E2]">
      <button className="" onClick={handleDecrement}>
        -
      </button>
      <span className=" font-semibold">{quantity}</span>
      <button className="" onClick={handleIncrement}>
        +
      </button>
    </div>
  );
}

export default QuantityController;

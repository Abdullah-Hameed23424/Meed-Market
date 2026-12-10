function OrderSummary() {
  return (
    <div className="card mt-11 rounded-[20px] bg-secondary px-8 py-8.5 w-[400px]">
      <h4 className="font-bold text-primary text-[25px]">Order Summary</h4>
      <hr className="border-[#CFDCD0] my-6.5" />
      <div className="space-y-6.5">
        <div className="flex justify-between items-center">
          <span className="text-tertiary">Subtotal</span>
          <span className="font-bold text-primary text-[16px]">$127.00</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-tertiary">Shipping</span>
          <span className="text-sm text-tertiary ">Calculated at checkout</span>
        </div>
        <hr className="border-[#CFDCD0] my-6.5" />
        <div className="flex justify-between items-center font-bold text-lg">
          <span className="text-primary font-bold text-[18px]">Total</span>
          <span className="text-primary font-bold text-[30px]">$127.00</span>
        </div>

        <button className="btn-primary w-full h-[56px] mt-5.5">
          Continue to checkout
        </button>

        <p className="secure-note text-tertiary text-sm font-normal text-center mt-8">
          Secure checkout · Easy returns
        </p>
      </div>
    </div>
  );
}

export default OrderSummary;

import Review from "../../../shared/components/ui/Review";

function ProductDetailsCard() {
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
    </div>
  );
}

export default ProductDetailsCard;

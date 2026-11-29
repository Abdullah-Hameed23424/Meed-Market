import { useParams } from "react-router";
import Gallery from "../components/Gallery";
import ProductDetailsCard from "../components/ProductDetailsCard";

function ProductDetails() {
  const { id, name } = useParams();

  return (
    <div className="container flex gap-17.5">
      <Gallery name={name} />

      <ProductDetailsCard />
    </div>
  );
}

export default ProductDetails;

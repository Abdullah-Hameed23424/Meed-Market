import { Link } from "react-router";
import logo from "../../../../public/meed-market.svg";

function Brand({ BrandTaglineColor }) {
  return (
    <Link to="/" className="brand flex-2  flex gap-4">
      <img
        className="w-13 h-13 object-contain"
        src={logo}
        alt="Meed Market Logo"
      />

      <div className="brand-info">
        <h1 className="font-bold text-[25px] tracking-tighter">Meed Market</h1>
        <p
          className={`font-light text-[9px] ${BrandTaglineColor || "text-[#667387]"}`}
        >
          GOOD FINDS. BETTER DAYS.
        </p>
      </div>
    </Link>
  );
}

export default Brand;

import { Link, useLocation } from "react-router";

function Breadcrumbs() {
  return (
    <nav className="flex items-center gap-2 text-sm text-[#607268] pt-11">
      <Link
        to="/"
        className="cursor-pointer hover:text-primary transition-all duration-300"
      >
        Home
      </Link>
      <span>/</span>
      <span>Your Cart</span>
    </nav>
  );
}

export default Breadcrumbs;

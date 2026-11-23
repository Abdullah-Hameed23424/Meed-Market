import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import logo from "../../../../public/meed-market.svg";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="container flex justify-between items-center h-22">
        <Link to="/" className="brand flex-2  flex gap-4">
          <img
            className="w-13 h-13 object-contain"
            src={logo}
            alt="Meed Market Logo"
          />

          <div className="brand-info">
            <h1 className="font-bold text-[25px] tracking-tighter">
              Meed Market
            </h1>
            <p className="font-light text-[9px] text-[#667387]">
              GOOD FINDS. BETTER DAYS.
            </p>
          </div>
        </Link>

        <nav className="flex-2 flex gap-10 p-5 text-black">
          <Link className="nav-link" to="/">
            Home
          </Link>
          <Link className="nav-link" to="/shop">
            Shop
          </Link>
          <Link className="nav-link" to="/about">
            About
          </Link>
          <Link className="nav-link" to="/contact">
            Contact
          </Link>
        </nav>

        <div className="header-actions flex-2 flex gap-4 justify-between items-center">
          <input
            className="border border-solid border-[#E5EBEB] bg-[#F7FAF7] py-2 px-4 rounded-md outline-none"
            type="search"
            placeholder="Search products..."
          />

          <button
            className="btn-primary bg-[#12213B] flex items-center gap-2"
            type="button"
          >
            <FontAwesomeIcon icon={faCartShopping} />
            Cart
          </button>

          <div className="profile-icon">A</div>
        </div>
      </div>
    </header>
  );
}

export default Header;

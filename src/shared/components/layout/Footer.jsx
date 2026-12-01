import Brand from "../ui/Brand";
import { Link } from "react-router";

function Footer() {
  return (
    <footer className="footer mt-17 bg-primary text-white px-18 py-12">
      <div className="container flex gap-26.5 flex-wrap bg-primary!">
        <div className="brand flex-1">
          <Brand BrandTaglineColor={"text-white"} />

          <p className="brand-description pt-6 text-sm/8 font-inter-thin">
            Thoughtfully picked essentials and unique finds for a better
            everyday.
          </p>
        </div>
        <div className="nav-links flex justify-between flex-2">
          <div className="shop-links">
            <h4 className="heading text-[15px] font-semibold pb-4">Shop</h4>
            <ul className="flex flex-col gap-2 text-sm/8 font-inter-thin">
              <Link to="/all-products">
                <li>All Products</li>
              </Link>
              <Link to="/home-living">
                <li>Home & Living</li>
              </Link>
              <Link to="/tech-gadgets">
                <li>Tech & Gadgets</li>
              </Link>
              <Link to="/accessories-wellness">
                <li>Accessories & Wellness</li>
              </Link>
            </ul>
          </div>
          <div className="store-links">
            <h4 className="heading text-[15px] font-semibold pb-4">
              Meed Market
            </h4>
            <ul className="flex flex-col gap-2 text-sm/8 font-inter-thin">
              <Link to="/about-us">
                <li>About us</li>
              </Link>
              <Link to="/contact-us">
                <li>Contact us</li>
              </Link>
            </ul>
          </div>
          <div className="customer-care-links">
            <h4 className="heading text-[15px] font-semibold pb-4">
              Customer Care
            </h4>
            <ul className="flex flex-col gap-2 text-sm/8 font-inter-thin">
              <Link to="/shipping-delivery">
                <li>Shipping & Delivery</li>
              </Link>
              <Link to="/returns-refunds">
                <li>Returns & refunds</li>
              </Link>
            </ul>
          </div>
        </div>

        <div className="footer-rights-privacy font-inter-thin w-full pt-5.5 border-t border-t-white/20 flex justify-between items-center text-[#DCE8DF]">
          <p className="rights flex-3">
            &copy; 2026 Meed Market. All rights reserved.
          </p>

          <div className="privacy-and-terms flex-1 flex justify-between font-thin">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-service">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

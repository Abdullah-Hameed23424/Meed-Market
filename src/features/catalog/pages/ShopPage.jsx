import Filter from "../components/Filter";
import ProductsSection from "../components/ProductsSection";
import SortBy from "../components/Sort";

function Shop() {
  return (
    <div className="container">
      <div className="eyebrow uppercase text-[11px] font-bold text-primary tracking-widest">
        The Collection
      </div>

      <h2 className="shop-heading text-[40px] font-bold text-primary py-4.25">
        Shop all products
      </h2>

      <p className="shop-description text-[16px] text-[#607268]">
        Discover useful things, thoughtful details, and new favorites.
      </p>

      <div className="search-control mt-9.25 flex gap-2 justify-stretch">
        <input
          type="search"
          name=""
          id=""
          placeholder="Search by product name..."
          className="flex-4 border border-solid border-[#E5EBEB] bg-[#F7FAF7] py-2 px-4 rounded-md outline-none placeholder:text-sm placeholder:text-[#607268]"
        />

        <SortBy />
      </div>

      <Filter />

      <ProductsSection />
    </div>
  );
}

export default Shop;

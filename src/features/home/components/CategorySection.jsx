import SectionTitleAndDescription from "./SectionTitleAndDescription";
import CategoryTile from "./CategoryTile";

function CategorySection() {
  return (
    <article className="category-section py-13">
      <SectionTitleAndDescription
        title={"Shop by category"}
        description={"A good place to start."}
      />

      <div className="tiles pt-5 flex gap-6 justify-between">
        <CategoryTile title={"Home & Living"} bgColor={"bg-[#F4E7DF]"} />
        <CategoryTile title={"Tech & Gadgets"} bgColor={"bg-[#ECE9F4]"} />
        <CategoryTile title={"Accessories"} bgColor={"bg-[#E4F0E8]"} />
        <CategoryTile title={"Wellness"} bgColor={"bg-[#F4EEDB]"} />
      </div>
    </article>
  );
}

export default CategorySection;

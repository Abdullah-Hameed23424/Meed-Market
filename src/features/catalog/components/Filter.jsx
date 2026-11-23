import FilterChip from "./FilterChip";

function Filter() {
  return (
    <div className="flex gap-3 pt-6">
      <FilterChip label={"All products"} active={true} />
      <FilterChip label={"Home & Living"} active={false} />
      <FilterChip label={"Tech"} active={false} />
      <FilterChip label={"Accessories"} active={false} />
      <FilterChip label={"Wellness"} active={false} />
    </div>
  );
}

export default Filter;

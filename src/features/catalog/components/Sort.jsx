function SortBy() {
  return (
    <select className="border border-solid border-[#E5EBEB] bg-[#F7FAF7] rounded-md text-sm text-primary flex-1 outline-none">
      <option value="">Choose a category</option>
      <option value="electronics">Electronics</option>
      <option value="clothes">Clothes</option>
      <option value="books">Books</option>
    </select>
  );
}

export default SortBy;

function FilterChip({ label, active }) {
  return (
    <div
      className={`chip py-2 px-6 rounded-full border border-solid border-[#E3E9E2] text-[13px] ${active ? "bg-primary text-white!" : "text-[#52695D]"} cursor-pointer hover:bg-primary hover:text-white transition-all duration-300`}
    >
      {label}
    </div>
  );
}

export default FilterChip;

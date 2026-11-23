function SectionTitleAndDescription({ title, description }) {
  return (
    <>
      <h4 className="title text-3xl font-bold text-primary tracking-tighter">
        {title}
      </h4>
      <h4 className="description text-sm text-[#607268] pt-2">{description}</h4>
    </>
  );
}

export default SectionTitleAndDescription;

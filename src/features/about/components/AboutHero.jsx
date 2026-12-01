import heroArt from "../../../assets/images/About/About-artwork.svg";

function AboutHero() {
  return (
    <div className="about-hero bg-primary text-white   rounded-[28px] flex justify-between">
      <div className="about-hero-texts flex-3 px-11 py-13">
        <div className="about-eyebrow text-[11px] tracking-widest uppercase font-bold">
          A LITTLE MORE THOUGHT IN EVERY FIND
        </div>

        <h3 className="about-title font-bold text-[68px] tracking-tighter leading-[72px] mt-8.5">
          Good finds.
          <br />
          Better days.
        </h3>

        <p className="about-description mt-13.5 text-[16px] font-inter-thin">
          Meed Market brings together everyday essentials and independent
          discoveries in one welcoming place.
        </p>
      </div>
      <img
        src={heroArt}
        alt="About Hero Art"
        className="hero-art flex-2 w-[532px] h-[424px] object-contain m-5 rounded-[20px]"
      />
    </div>
  );
}

export default AboutHero;

import heroArt from "../../../assets/images/Home/Hero-art.png";

function HeroPanel() {
  return (
    <article className="hero-panel flex gap-4 bg-secondary p-5 rounded-2xl">
      <div className="hero-texts flex-1">
        <p className="hero-eyebrow font-bold text-primary text-[11px] py-7">
          THE MARKETPLACE FOR EVERYDAY DISCOVERIES
        </p>

        <h2 className="hero-title text-[64px] font-bold text-primary pb-6 leading-none">
          Find your next favorite thing.
        </h2>

        <p className="hero-description text-[16px] text-[#53695F] pb-12">
          Thoughtfully picked essentials, unique finds, and little upgrades that
          make every day feel a bit better.
        </p>

        <button type="button" className="btn-primary">
          Explore the collection
        </button>
      </div>

      <div className="hero-art flex-1 relative">
        <img src={heroArt} alt="Home art" className="w-133 h-106" />
        <p className="hero-art-caption text-primary font-bold tracking-widest absolute bottom-4 left-4">
          CREATED FOR YOU
        </p>
      </div>
    </article>
  );
}

export default HeroPanel;

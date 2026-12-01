import AboutHero from "../components/AboutHero";
import curatedChoices from "../../../assets/images/About/icons/curated-choices.svg";
import simpleExperience from "../../../assets/images/About/icons/simple-experience.svg";
import peopleFirst from "../../../assets/images/About/icons/people-first.svg";

function About() {
  const values = [
    {
      icon: curatedChoices,
      title: "Curated Choices",
      description: "Useful products, thoughtful design.",
    },
    {
      icon: simpleExperience,
      title: "Simple Experience",
      description: "Easy discovery from first click to checkout.",
    },
    {
      icon: peopleFirst,
      title: "People First",
      description: "A welcoming space for shoppers and makers.",
    },
  ];

  return (
    <article className="about">
      <div className="container">
        <AboutHero />

        <div className="mission mt-15.5">
          <h3 className="heading text-primary font-bold tracking-tight text-4xl">
            A marketplace with a human touch
          </h3>

          <p className="copy text-base text-[#607268] leading-7.25 mt-5.5">
            We believe shopping should feel simple, inspiring, and personal.
            <br />
            Every detail is designed to help you find something you'll love.
          </p>
        </div>

        <div className="values mt-19.5 grid grid-cols-3 gap-x-10">
          {values.map((value, index) => (
            <ValueCard key={index} {...value} />
          ))}
        </div>
      </div>
    </article>
  );
}

export default About;

function ValueCard({ icon, title, description }) {
  return (
    <div className="value-card border border-[#E3E9E2] rounded-[20px] bg-white p-7 hover:scale-110 transition-transform duration-300">
      <div className="h-13 w-13 rounded-[14px] bg-[#E4F0E8] flex justify-center items-center">
        <img src={icon} alt={title} className=" text-2xl" />
      </div>
      <h4 className="heading text-[22px] font-semibold mt-7 text-primary">
        {title}
      </h4>
      <p className="copy text-base text-[#607268] mt-5.5">{description}</p>
    </div>
  );
}

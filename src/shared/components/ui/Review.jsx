import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

function Review({ review, fontSize = "text-[11px]" }) {
  return (
    <div className="review flex gap-2 text-[11px] text-[#886322]">
      <div className="stars">
        <FontAwesomeIcon icon={faStar} />
        <FontAwesomeIcon icon={faStar} />
        <FontAwesomeIcon icon={faStar} />
        <FontAwesomeIcon icon={faStar} />
        <FontAwesomeIcon icon={faStar} />
      </div>
      <span className={fontSize}>{review}</span>
    </div>
  );
}

export default Review;

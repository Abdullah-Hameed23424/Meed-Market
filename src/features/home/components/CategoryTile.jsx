import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function CategoryTile({ title, bgColor }) {
  return (
    <div
      className={`tile cursor-pointer flex-1 flex justify-between items-center py-10 px-6 ${bgColor} rounded-xl text-primary hover:scale-110 transition duration-300`}
    >
      <p className="title font-semibold">{title}</p>
      <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
    </div>
  );
}

export default CategoryTile;

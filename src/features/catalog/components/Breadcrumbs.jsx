import { parse } from "@fortawesome/fontawesome-svg-core";
import { Link, useLocation } from "react-router";

function Breadcrumbs({ productName }) {
  var paths = window.location.pathname.split("/").filter(Boolean);

  paths = paths.filter((path) => {
    return Number.isNaN(Number(path));
  });

  return (
    <nav className="flex items-center gap-2 text-sm text-[#607268] pt-11">
      <Link
        to="/"
        className="cursor-pointer hover:text-primary transition-all duration-300"
      >
        Home
      </Link>

      {paths.map((path, index) => {
        const isLast = index === paths.length - 1;

        return (
          <div key={index} className="flex items-center gap-2">
            <span>/</span>

            {isLast ? (
              <span>{productName || path}</span>
            ) : (
              <Link
                to={`/${paths.slice(0, index + 1).join("/")}`}
                className="cursor-pointer hover:text-primary transition-all duration-300"
              >
                {path}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export default Breadcrumbs;

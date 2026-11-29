import Breadcrumbs from "../components/Breadcrumbs";
import galleryThumnail1 from "../../../assets/images/gallery/Gallery-thumbnail-1.svg";
import galleryThumnail2 from "../../../assets/images/gallery/Gallery-thumbnail-2.svg";
import galleryThumnail3 from "../../../assets/images/gallery/Gallery-thumbnail-3.svg";
import { useState } from "react";

function Gallery({ name }) {
  const [isActive, setIsActive] = useState(galleryThumnail1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const changeImage = (path, index) => {
    setIsActive(path);
    setActiveImageIndex(index);
  };

  return (
    <div className="gallery">
      <Breadcrumbs productName={name} />
      <img
        src={isActive}
        alt="Product Gallery"
        className="product-gallery mt-7 w-170 h-170 object-cover rounded-4xl bg-transparent cursor-pointer"
      />
      <div className="gallery-thumbnails mt-6 flex gap-5">
        <img
          src={galleryThumnail1}
          alt="Gallery Thumbnail 1"
          className={`w-33 h-33 object-cover thumbnail-1 rounded-[12px] cursor-pointer transition-all duration-300 hover:scale-105 ${activeImageIndex === 0 ? "border border-primary" : ""}`}
          onClick={() => changeImage(galleryThumnail1, 0)}
        />
        <img
          src={galleryThumnail2}
          alt="Gallery Thumbnail 2"
          className={`w-33 h-33 object-cover thumbnail-1 rounded-[12px] cursor-pointer transition-all duration-300 hover:scale-105 ${activeImageIndex === 1 ? "border border-primary" : ""}`}
          onClick={() => changeImage(galleryThumnail2, 1)}
        />
        <img
          src={galleryThumnail3}
          alt="Gallery Thumbnail 3"
          className={`w-33 h-33 object-cover thumbnail-1 rounded-[12px] cursor-pointer transition-all duration-300 hover:scale-105 ${activeImageIndex === 2 ? "border border-primary" : ""}`}
          onClick={() => changeImage(galleryThumnail3, 2)}
        />
      </div>
    </div>
  );
}

export default Gallery;

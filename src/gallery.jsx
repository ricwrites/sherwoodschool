
import React from "react";
import "./gallery.css";

import Gallery1 from "./assets/FB_IMG_1796642538633.jpg";
import Gallery2 from "./assets/FB_IMG_1796642543715.jpg";
import Gallery3 from "./assets/FB_IMG_1796642555378.jpg";
import Gallery4 from "./assets/FB_IMG_1796642655727.jpg";
import Gallery5 from "./assets/FB_IMG_1796642682237.jpg";
import Gallery6 from "./assets/FB_IMG_1796642695816.jpg";
import Gallery7 from "./assets/FB_IMG_1796642748170.jpg";
import Gallery8 from "./assets/FB_IMG_1796642753815.jpg";
import Gallery9 from "./assets/FB_IMG_1796642791023.jpg";
import Gallery10 from "./assets/Gall10.jpg";
import Gallery11 from "./assets/Gall11.jpg";
import Gallery12 from "./assets/Gall12.jpg";
import Gallery13 from "./assets/Gall13.jpg";
import Gallery14 from "./assets/Gall14.jpg";
import Gallery15 from "./assets/Gall15.jpg";
import Gallery16 from "./assets/Gall16.jpg";

const Gallery = () => {

  const images = [
    Gallery1,
    Gallery2,
    Gallery3,
    Gallery4,
    Gallery5,
    Gallery6,
    Gallery7,
    Gallery8,
    Gallery9, 
    Gallery10, 
    Gallery11, 
    Gallery12, 
    Gallery13, 
    Gallery14, 
    Gallery15, 
    Gallery16
  ];

  return (
    <section className="gallery-section">

      <div className="gallery-container">

        <h1 className="gallery-heading">Our Gallery</h1>

        <p className="gallery-description">
          A glimpse into life, learning and experiences at Sherwood.
        </p>

        <div className="gallery-grid">
          {images.map((image, index) => (
            <div className="gallery-item" key={index}>
              <img
                src={image}
                alt={`Sherwood Gallery ${index + 1}`}
                loading="lazy"
              />
            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

export { Gallery };
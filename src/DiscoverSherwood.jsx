
import React, { useState } from "react";
import "./DiscoverSherwood.css";

import SchoolImage from "./assets/Sherwood.jpg";

const slides = [
  {
    title: "Our Mission",
    text: "At Sherwood, we strive to create an environment where every student is encouraged to explore, learn and reach their full potential. We believe in nurturing confident, responsible and independent individuals."
  },
  {ttitle:"Our Educational Philosophy"
text: "At Sherwood, we believe that education extends far beyond textbooks, examinations and academic achievements. It is about developing character, discovering individual potential, building confidence and preparing children for life.While academic excellence remains an important priority, equal emphasis is placed on emotional, social, physical, creative and moral development. We recognise that every child is unique, with different abilities, interests and aspirations, and strive to provide opportunities for each child to discover and develop their strengths."
    title: "Our Values",
    text: "We believe that education goes beyond the classroom. Integrity, respect, curiosity, compassion and a commitment to lifelong learning form the foundation of everything we do."
  },
  {
    title: "Our History",
    text: "Sherwood's journey is built on a commitment to education, personal growth and community. Our history reflects the dedication of generations of educators who have helped shape the school."
  },
  {
    title: "Our Community",
    text: "We believe that a strong school community is built through collaboration. Students, teachers and families work together to create a supportive environment where everyone belongs."
  }
];

const DiscoverSherwood = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((current) =>
      (current + 1) % slides.length
    );
  };

  const previousSlide = () => {
    setActiveSlide((current) =>
      (current - 1 + slides.length) % slides.length
    );
  };

  return (
    <section className="discover-section">

      <div className="discover-container">

        <div className="discover-header">
          <h2>Discover Sherwood</h2>
          <p>Get to know who we are and what we stand for.</p>
        </div>

        <div className="discover-content">

          {/* Fixed school photograph */}
          <div className="discover-image">
            <img
              src={SchoolImage}
              alt="Sherwood School"
              loading="lazy"
            />
          </div>

          {/* Changing text */}
          <div className="discover-text">

            <div className="discover-slide" key={activeSlide}>
              <span className="discover-number">
                0{activeSlide + 1} / 0{slides.length}
              </span>

              <h3>{slides[activeSlide].title}</h3>

              <p>{slides[activeSlide].text}</p>
            </div>

            {/* Navigation */}
            <div className="discover-navigation">

              <div className="discover-dots">
                {slides.map((slide, index) => (
                  <button
                    key={index}
                    className={
                      activeSlide === index
                        ? "discover-dot active"
                        : "discover-dot"
                    }
                    onClick={() => setActiveSlide(index)}
                    aria-label={`View ${slide.title}`}
                    aria-current={
                      activeSlide === index ? "true" : undefined
                    }
                  />
                ))}
              </div>

              <div className="discover-arrows">
                <button
                  onClick={previousSlide}
                  aria-label="Previous slide"
                >
                  &#8592;
                </button>

                <button
                  onClick={nextSlide}
                  aria-label="Next slide"
                >
                  &#8594;
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export {DiscoverSherwood};

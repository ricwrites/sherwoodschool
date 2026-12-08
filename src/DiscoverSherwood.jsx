
import React, { useState } from "react";
import "./DiscoverSherwood.css";

import SchoolImage from "./assets/Sherwood.jpg";


const slides = [
  {
    title: "Our Educational Philosophy",
    paragraphs: [
      "At Sherwood, we believe that education extends far beyond textbooks, examinations and academic achievements. It is about developing character, discovering individual potential, building confidence and preparing children for life.",
      "While academic excellence remains an important priority, equal emphasis is placed on emotional, social, physical, creative and moral development. We recognise that every child is unique, with different abilities, interests and aspirations, and strive to provide opportunities for each child to discover and develop their strengths.",
      "Our motto, “Deeds Not Words,” reflects our belief that true character is demonstrated through actions, integrity, commitment and responsibility."
    ]
  },
  {
    title: "Our Vision",
    paragraphs: [
      "To nurture confident, compassionate, independent and responsible individuals who strive for excellence, uphold strong moral values and contribute positively to society.",
      "We aspire to create an institution where tradition and innovation go hand in hand, preparing students to face the challenges of an ever-changing world without losing sight of their values and identity."
    ]
  },
  {
    title: "Our Mission",
    paragraphs: [
      "To provide quality education in a safe, supportive and stimulating learning environment."
    ],
    points: [
      "To encourage curiosity, critical thinking, creativity and independent learning.",
      "To promote discipline, integrity, empathy and respect for others.",
      "To recognise and nurture the individual talents and abilities of every student.",
      "To provide meaningful opportunities for leadership, teamwork and personal growth.",
      "To foster a strong partnership between the school, parents and the wider community.",
      "To prepare students not only for examinations but also for the responsibilities and challenges of life."
    ]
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

{slides[activeSlide].paragraphs?.map((paragraph, index) => (
  <p key={index}>{paragraph}</p>
))}

{slides[activeSlide].points && (
  <ul className="discover-points">
    {slides[activeSlide].points.map((point, index) => (
      <li key={index}>{point}</li>
    ))}
  </ul>
)}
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

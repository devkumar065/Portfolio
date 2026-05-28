import { useState, useCallback } from "react";
import "./styles/Certificate.css";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const certificates = [
  {
    title: "Hackathon Deviation",
    issuer: "BlockseBlock - Web3 Sabha",
    date: "2024",
    image: "/images/certificate1.png",
  },
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    date: "2025",
    image: "/images/certificate2.png",
  },
  {
    title: "YouTube Mastery",
    issuer: "SkillGuru",
    date: "2024",
    image: "/images/certificate3.png",
  },
  {
    title: "Python (Basic)",
    issuer: "HackerRank",
    date: "2024",
    image: "/images/certificate4.png",
  },
];

const Certificate = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? certificates.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === certificates.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="certificate-section" id="certificates">
      <div className="certificate-container section-container">
        <h2>
          My <span>Certificates</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous certificate"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next certificate"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {certificates.map((cert, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{cert.title}</h4>
                        <p className="carousel-category">{cert.issuer}</p>
                        <div className="carousel-date">
                          <span className="date-label">Issued</span>
                          <p>{cert.date}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="certificate-image"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {certificates.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${
                  index === currentIndex ? "carousel-dot-active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to certificate ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificate;

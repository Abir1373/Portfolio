import axios from "axios";
import { useEffect, useState } from "react";

const SliderPortfolio = () => {
  const [slides, setSlides] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    axios
      .get("/data2.json")
      .then((res) => setSlides(res.data))
      .catch(console.error);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  if (!slides.length) return null;

  return (
    <div className="carousel w-full relative">
      <div className="carousel-item w-full">
        <img src={slides[current].img_src} className="w-full" />

        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
          <button onClick={prevSlide} className="btn btn-circle">
            ❮
          </button>
          <button onClick={nextSlide} className="btn btn-circle">
            ❯
          </button>
        </div>
      </div>
    </div>
  );
};

export default SliderPortfolio;

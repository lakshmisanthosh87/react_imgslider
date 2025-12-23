import React, { useEffect, useState } from "react";
import "./index.css";

function ImageSlider({ url, limit }) {
  const [images, setImages] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    async function fetchImages() {
      try {
        const response = await fetch(`${url}?limit=${limit}`);
        const data = await response.json();
        setImages(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load images");
        setLoading(false);
      }
    }

    fetchImages();
  }, [url, limit]);

  const prevSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  if (loading) return <h2 className="status">Loading...</h2>;
  if (error) return <h2 className="status">{error}</h2>;

  return (
    <div className="slider-container">
      <button className="nav-btn" onClick={prevSlide}>
        ⬅
      </button>

      <img
        src={images[current].download_url}
        alt="slider"
        className="slider-img"
      />

      <button className="nav-btn" onClick={nextSlide}>
        ➡
      </button>

      <p className="count">
        {current + 1} / {images.length}
      </p>
    </div>
  );
}

export default ImageSlider;

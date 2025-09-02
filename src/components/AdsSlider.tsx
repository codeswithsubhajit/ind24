
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

import banner1 from "../assets/img/banner-ad/banner-1.jpg";
import banner2 from "../assets/img/banner-ad/banner-2.jpg";
import banner3 from "../assets/img/banner-ad/banner-3.jpg";

const AdsSlider = () => {
  const settings = {
    dots: false,          // Show navigation dots
    arrows: false,        // Show prev/next arrows
    infinite: true,      // Loop slides
    speed: 800,          // Transition speed
    slidesToShow: 1,     // Show 1 slide at a time
    slidesToScroll: 1,
    autoplay: true,      // Enable autoplay
    autoplaySpeed: 2000, // Autoplay delay
    fade: true,          // Fade effect between slides
    pauseOnHover: true,  // Pause on hover
  };

  const banners = [banner1, banner2, banner3];

  return (
    <section className="banner-slider">
      <div className="container">
        <div className="row">
            <div className="col">
                <Slider {...settings}>
        {banners.map((banner, index) => (
          <div key={index}>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <img
                src={banner}
                alt={`Banner ${index + 1}`}
                style={{ width: "100%", display: "block", borderRadius: "8px" }}
              />
            </a>
          </div>
        ))}
      </Slider>
            </div>
        </div>
      </div>
    </section>
  );
};

export default AdsSlider;

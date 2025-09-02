import { useState } from 'react';
import mainImg from '../assets/img/blog/blog_9_4.jpg'
import thumbImg from '../assets/img/blog/blog_3_9.jpg'

const VideoPlaylist = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const videos = [
    {
      category: "Animals",
      color: "#019D9E",
      title: "Cat-tastic updates, keeping you feline fine",
      date: "25 Mar, 2025",
      videoUrl: "https://www.youtube.com/watch?v=_sI_Ps7JSEk",
      imageThumb: thumbImg,
      imageMain: mainImg
    },
    {
      category: "Health",
      color: "#00D084",
      title: "Holistic Living: Balancing Mind, Body, and Soul",
      date: "22 Mar, 2025",
      videoUrl: "https://www.youtube.com/watch?v=_sI_Ps7JSEk",
      imageThumb: thumbImg,
      imageMain: mainImg
    },
    {
      category: "Fitness",
      color: "#FF1D50",
      title: "Sweat and Success Tales of Dedication in Fitness",
      date: "27 Mar, 2025",
      videoUrl: "https://www.youtube.com/watch?v=_sI_Ps7JSEk",
      imageThumb: thumbImg,
      imageMain: mainImg
    },
    {
      category: "Technology",
      color: "#007BFF",
      title: "Tech Horizons Navigating the Digital Landscape",
      date: "11 Mar, 2025",
      videoUrl: "https://www.youtube.com/watch?v=_sI_Ps7JSEk",
      imageThumb: thumbImg,
      imageMain: mainImg
    }
  ];

  return (
    <div className="space dark-theme bg-title-dark mb-5">
      <div className="container">
        <h2 className="sec-title has-line">Latest Video Playlist</h2>
        <div className="row">
          {/* Sidebar Thumbnails */}
          <div className="col-xl-4 col-lg-2">
            <div className="blog-tab">
              {videos.map((video, index) => (
                <div
                  key={index}
                  className={`tab-btn ${index === activeIndex ? "active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="blog-style2">
                    <div className="blog-img img-100">
                      <img src={video.imageThumb} alt="blog thumbnail" />
                      <div className="icon"><i className="fal fa-waveform-lines"></i></div>
                      <a href={video.videoUrl} className="play-btn popup-video">
                        <i className="fas fa-play"></i>
                      </a>
                    </div>
                    <div className="blog-content">
                      <a data-theme-color={video.color} href="#" className="category">{video.category}</a>
                      <h3 className="box-title-20">
                        <a className="hover-line" href="#">{video.title}</a>
                      </h3>
                      <div className="blog-meta">
                        <a href="#"><i className="fal fa-calendar-days"></i>{video.date}</a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Video Panel */}
          <div className="col-xl-8 col-lg-10">
            <div className="blog-style8">
              <div className="blog-img">
                <img src={videos[activeIndex].imageMain} alt="Main video" />
                <a href={videos[activeIndex].videoUrl} className="play-btn popup-video">
                  <i className="fas fa-play"></i>
                </a>
              </div>
              <h3 className="box-title-30">
                <a className="hover-line" href="#">{videos[activeIndex].title}</a>
              </h3>
              <div className="blog-meta">
                <a data-theme-color={videos[activeIndex].color} href="#" className="category">{videos[activeIndex].category}</a>
                <a href="#"><i className="far fa-user"></i>By - Tnews</a>
                <a href="#"><i className="fal fa-calendar-days"></i>{videos[activeIndex].date}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlaylist;

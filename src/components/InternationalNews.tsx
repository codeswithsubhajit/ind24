import React from "react";
import NewsCard from "./NewsCard";
import type { NewsItem } from "../types/NewsItem";

// interface NewsItem {
//   id: number;
//   title: string;
//   desc: string;
//   date: string;
//   img: string;
// }

interface InternationalNewsProps {
  adsImg: string;
  subscribeBg: string;
  sectionName: string;
  newsData: NewsItem[];
}


// const InternationalNews = ({ adsImg, subscribeBg, sectionName,newsData }) => {

const InternationalNews: React.FC<InternationalNewsProps> = ({
  adsImg,
  subscribeBg,
  sectionName,
  newsData,
}) => {
  return (
    <section className="space">
      <div className="container">
        <div className="row">
          {/* News Column */}
          <div className="col-xl-9">
            <h2 className="sec-title has-line">{sectionName}</h2>
            <div className="row gy-4 dark-theme img-overlay2">
              {newsData.map((news, index) => (
                <div key={news.id} className="col-xl-6 col-md-6">
                  <NewsCard news={news} size={index === 0 ? "large" : "small"} />
                </div>
              ))}
            </div>
          </div>

          {/* Ads / Sidebar Column */}
          <div className="col-xl-3 mt-35 mt-xl-0">
            <div className="sidebar-area">
              {/* Ads Widget */}
              <div className="widget mb-30">
                <div className="widget-ads">
                  <a href="#">
                    <img className="w-100" src={adsImg} alt="ads" />
                  </a>
                </div>
              </div>

              {/* Newsletter Widget */}
              <div
                className="widget newsletter-widget2 mb-30"
                style={{ backgroundImage: `url(${subscribeBg})` }}
              >
                <h3 className="box-title-24">Subscribe Our Newsletter</h3>
                <form className="newsletter-form">
                  <input
                    className="form-control"
                    type="email"
                    placeholder="Enter Email"
                    required
                  />
                  <button type="submit" className="th-btn btn-fw">
                    Subscribe Now
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternationalNews;

import NewsCard from "./NewsCard";

import type { NewsItem } from "../types/NewsItem";

// Define component props
interface LatestNewsProps {
  sectionName: string;
  newsData: NewsItem[];
}

const LatestNews = ({ sectionName, newsData }: LatestNewsProps) => {
  const latestFive = newsData.slice(0, 5);
  const [firstNews, ...restNews] = latestFive;

  return (
    <section className="space">
      <div className="container">
        <div className="row">
          <div className="col-xl-12">
            <h2 className="sec-title has-line">{sectionName}</h2>
          </div>
        </div>

        <div className="row gy-4">
          {/* First Large News */}
          <div className="col-xl-6 mb-4 mb-xl-0 dark-theme img-overlay2">
            <NewsCard news={firstNews} size="large" />
          </div>

          {/* Remaining 4 Small News */}
          <div className="col-xl-6 dark-theme img-overlay2">
            <div className="row gy-4">
              {restNews.map((news: NewsItem, index: number) => (
                <div key={index} className="col-xl-6 col-md-6">
                  <NewsCard news={news} size="small" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;

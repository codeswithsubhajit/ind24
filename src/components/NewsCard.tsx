import React from 'react';
import type { NewsItem } from '../types/NewsItem';

// ✅ Define props for NewsCard
interface NewsCardProps {
  news: NewsItem;
  size: 'large' | 'small';
}

const NewsCard: React.FC<NewsCardProps> = ({ news, size }) => {
  return (
    <div className="blog-style3">
      <div className="blog-img">
        <img src={news.img} alt={news.title} />
      </div>
      <div className="blog-content">
        <a
          href="#!"
          className="category"
          style={{ backgroundColor: news.categoryColor }}
        >
          {news.category}
        </a>
        <h3 className={size === 'large' ? 'box-title-30' : 'box-title-18'}>
          <a className="hover-line" href="#!">
            {news.title}
          </a>
        </h3>
        <div className="blog-meta">
          <a href="#!">
            <i className="far fa-user"></i> By - {news.author}
          </a>
          <a href="#!">
            <i className="fal fa-calendar-days"></i> {news.date}
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;

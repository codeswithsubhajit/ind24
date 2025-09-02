
import ads2 from '../assets/img/ads/add2.jpg';
import subscribeBg from '../assets/img/bg/particle_bg_1.png';
// import videoImg from '../assets/img/blog/blog_3_10.jpg'
import VideoPlaylist from '../components/VideoPlaylist';
import PopularCategoryNews from '../components/PopularCategoryNews';
import LatestNews from '../components/LatestNews';
import AdsSlider from '../components/AdsSlider';
import InternationalNews from '../components/InternationalNews';


import trendingNewsRaw from '../data/trendingNews.json';
import technologyNewsRaw from '../data/technologyNews.json'
import internationalNewsRaw from '../data/internationalNews.json'
import LiveStreamingSection from '../components/LiveStreamingSection';

// import type { HomeItem } from '../types/HomeItem';
import type { NewsItem } from '../types/NewsItem';

const normalizeNews = (data: any[]): NewsItem[] =>
  data.map((item, idx) => ({
    id: item.id ?? idx,
    img: item.img,
    category: item.category,
    categoryColor: item.categoryColor,
    title: item.title,
    author: item.author,
    date: item.date,
    desc: item.desc ?? "No description available",
  }));



const Home = () => {

  const trendingNewsData = normalizeNews(trendingNewsRaw);
  const technologyNewsData = normalizeNews(technologyNewsRaw);
  const internationalNewsData = normalizeNews(internationalNewsRaw);
  return (
    <>

      <LiveStreamingSection />

      <LatestNews sectionName="Trending News" newsData={trendingNewsData} />


      {/* Ads Slider Section  */}
      <AdsSlider />


      {/* Popular Category News Section */}
      <PopularCategoryNews />

      {/* New Video Playlist  */}
      <VideoPlaylist />


      {/* International News Section  */}
      <InternationalNews adsImg={ads2} subscribeBg={subscribeBg} sectionName="International News" newsData={internationalNewsData} />


      {/* Ads Slider Section  */}
      <AdsSlider />


      {/* Technology News Section */}
      <LatestNews sectionName="Technology News" newsData={technologyNewsData} />

      {/* Ads Slider Section  */}
      <AdsSlider />



    </>
  );
};

export default Home;

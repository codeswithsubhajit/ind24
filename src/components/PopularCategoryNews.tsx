import { useState, useEffect } from "react";
import recentPosts from '../data/recentPosts.json';
import catagoryPosts from '../data/catagoryPosts.json';

export default function PopularCategoryNews() {
  const [activeCategory, setActiveCategory] = useState("");
  const [categories, setCategories] = useState<string[]>([]);

  interface Post {
  id: number;
  category: string;
  title: string;
  desc: string;
  date: string;
  img: string;
}

const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  // const [filteredPosts, setFilteredPosts] = useState([]);

  useEffect(() => {
    // Extract unique categories from catagoryPosts JSON
    const uniqueCategories = [
      ...new Set(catagoryPosts.map(post => post.category))
    ];
    setCategories(uniqueCategories);
    setActiveCategory(uniqueCategories[0]); // default first category
  }, []);

  useEffect(() => {
    if (activeCategory) {
      const filtered = catagoryPosts
      .filter( post => post.category === activeCategory)
      .slice(-2);
      setFilteredPosts(filtered);
    }
  }, [activeCategory]);

  return (
    <section className="space">
      <div className="container">
        <div className="row news-section">

          {/* LEFT: Popular Category News */}
          <div className="col-xl-9">
            <div className="popular-news">
              <div className="row align-items-center mb-3">
                <div className="col">
                  <h2 className="sec-title has-line">Popular Category News</h2>
                </div>
                <div className="col-auto">
                  <div className="sec-btn">
                    <div className="tabs filter-menu filter-menu-active">
                      {categories.map((newsCatelog) => (
                        <button
                          key={newsCatelog}
                          className={`tab-btn ${activeCategory === newsCatelog ? "active" : ""}`}
                          onClick={() => setActiveCategory(newsCatelog)}
                        >
                          {newsCatelog}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Filtered posts based on selected category */}
              <div className="posts">
                {filteredPosts.map((post) => (
                  <div className="border-blog2 filter-item cat4" key={post.id}>
                    <div className="blog-style4">
                      <div className="blog-img">
                        <img src={post.img} alt={post.title} />
                      </div>
                      <div className="blog-content">
                        <a
                          data-theme-color="#59C2D6"
                          href="#!"
                          className="category"
                        >
                          {post.category}
                        </a>
                        <h3 className="box-title-24">
                          <a className="hover-line" href="#!">{post.title}</a>
                        </h3>
                        <p className="blog-text">{post.desc}</p>
                        <div className="blog-meta">
                          <a href="#!"><i className="far fa-user"></i>By - Tnews</a>
                          <a href="#!"><i className="fal fa-calendar-days"></i>{post.date}</a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* RIGHT: Recent Posts */}
          <div className="col-xl-3 mt-35 mt-xl-0 mb-10 sidebar-wrap">
            <div className="recent-news">
              <h3 className="sec-title ">Recent Posts</h3>
              <div className="row">
                {recentPosts.map((post) => (
                  <div className="col-xl-12 col-md-6 border-blog" key={post.id}>
                    <div className="blog-style2">
                      <div className="blog-img">
                        <img src={post.img} alt={post.title} />
                      </div>
                      <div className="blog-content">
                        <a
                          data-theme-color="#FF9500"
                          href="#!"
                          className="category"
                        >
                          {post.category}
                        </a>
                        <h3 className="box-title-18">
                          <a className="hover-line" href="#!">{post.title}</a>
                        </h3>
                        <div className="blog-meta">
                          <a href="#!"><i className="fal fa-calendar-days"></i>{post.date}</a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

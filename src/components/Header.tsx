import { useEffect, useState } from 'react';
import BreakingNewsTicker from './BreakingNewsTicker';
import logo from '../assets/img/logo.png';
import LanguageSwitcher from './LanguageSwitcher';
import CurrentDate from './CurrentDate';
import DesktopNav from './DesktopNav';
import SidebarNav from './SidebarNav';
import StatesNav from './StatesNav';

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? 'hidden' : 'auto';
  }, [isSidebarOpen]);

  return (
    <>
      {/* Sidebar Menu */}
      <div className={`sidemenu-wrapper sidemenu-1 ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidemenu-content">
          <button className="closeButton sideMenuCls" onClick={closeSidebar}>
            <i className="fa-solid fa-circle-xmark"></i>
          </button>

          <div className="widget">
            <div className="th-widget-about">
              <div className="about-logo">
                <a href="#">
                  <img className="light-img" src={logo} alt="Tnews" style={{width:"180px"}} />
                </a>
                <a href="#">
                  <img className="dark-img" src={logo} alt="Tnews" />
                </a>
              </div>
            </div>
          </div>

          <SidebarNav />

          <div className="widget newsletter-widget">
            <h3 className="widget_title">Subscribe</h3>
            <p className="footer-text">
              Sign up to get updates about us. Don't be hesitant, your email is safe.
            </p>
            <form className="newsletter-form">
              <input className="form-control" type="email" placeholder="Enter Email" required />
              <button type="submit" className="icon-btn">
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </form>
            <div className="mt-30">
              <input type="checkbox" id="Agree2" />
              <label htmlFor="Agree2">
                I have read and accept the <a href="#">Terms & Policy</a>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Backdrop */}
      {isSidebarOpen && <div className="sidemenu-backdrop" onClick={closeSidebar}></div>}

      {/* Search Popup */}
      <div className="popup-search-box">
        <button className="searchClose">
          <i className="fal fa-times"></i>
        </button>
        <form action="#">
          <input type="text" placeholder="What are you looking for?" />
          <button type="submit">
            <i className="fal fa-search"></i>
          </button>
        </form>
      </div>

      {/* Header */}
      <header
        className="th-header header-layout5 dark-theme header-layout1"
        style={{ backgroundColor: 'aliceblue', color: '#000' }}
      >
        <div className="header-top">
          <div className="container">
            <div className="row justify-content-center justify-content-lg-between align-items-center gy-2">
              <div className="col-auto d-none d-lg-block">
                <div className="header-links">
                  <ul>
                    <li>
                      <i className="fal fa-calendar-days"></i>
                      <CurrentDate />
                    </li>
                  </ul>
                  <ul>
                    <StatesNav />
                  </ul>
                </div>
              </div>

              <div className="col-auto">
                <div className="header-links">
                  <ul>
                    <li className="d-none d-sm-inline-block">
                      <i className="far fa-user"></i>
                      <a href="#">Login / register</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Main Nav */}
        <div className="sticky-wrapper">
          <div className="container">
            <div className="row gx-0">
              <div className="col-lg-2 d-none d-lg-inline-block">
                <div className="header-logo">
                  <a href="#">
                    <img src={logo} alt="Tnews" />
                  </a>
                </div>
              </div>

              <div className="col-lg-10">
                <BreakingNewsTicker />
                <div className="menu-area">
                  <div className="row align-items-center justify-content-between">
                    {/* Mobile Logo */}
                    <div className="col-auto d-lg-none d-block">
                      <div className="header-logo">
                        <a href="#">
                          <img className="light-img" src={logo} alt="Tnews"  />
                        </a>
                        <a href="#">
                          <img className="dark-img" src={logo} alt="Tnews" />
                        </a>
                      </div>
                    </div>

                    {/* Toggle Button */}
                    <div className="col-auto sideMenuToggle">
                      <div className="toggle-icon">
                        <a
                          href="#"
                          className="simple-icon sideMenuToggler"
                          onClick={(e) => {
                            e.preventDefault();
                            openSidebar();
                          }}
                        >
                          <i className="fa-solid fa-bars"></i>
                        </a>
                      </div>
                    </div>

                    {/* Desktop Nav */}
                    <div className="col-auto">
                      <nav className="main-menu d-none d-lg-inline-block">
                        <DesktopNav />
                      </nav>
                    </div>

                    {/* Language / Search */}
                    <div className="col-auto">
                      <div className="header-button">
                        <button type="button" className="simple-icon searchBoxToggler">
                          <i className="fa-solid fa-magnifying-glass"></i>
                        </button>
                        <LanguageSwitcher />
                        <button type="button" className="th-menu-toggle d-none">
                          <i className="far fa-bars"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;


import footerLogo from '../assets/img/logo.png';
import SidebarNav from './SidebarNav';
import StatesNav from './StatesNav';

const Footer = () => {
 

  return (
    <>
      <footer
        className="footer-wrapper footer-layout1"
        data-bg-src="/assets/img/bg/footer_bg_1.png"
      >
        <div className="widget-area">
          <div className="container">
            <div className="row justify-content-between">
              {/* Column 1: Logo + About */}
              <div className="col-md-6 col-xl-3">
                <div className="widget footer-widget">
                  <div className="th-widget-about">
                    <div className="about-logo">
                      <a href="#"><img src={footerLogo} alt="Tnews" /></a>
                    </div>
                    <p className="about-text">
                      Magazines cover a wide subjects, including not limited to fashion, lifestyle,
                      health, politics, business, Entertainment, sports, science,
                    </p>
                    <div className="th-social style-black">
                      <a href="https://www.facebook.com/"><i className="fab fa-facebook-f"></i></a>
                      <a href="https://www.twitter.com/"><i className="fa-brands fa-x-twitter"></i></a>
                      <a href="https://www.linkedin.com/"><i className="fab fa-linkedin-in"></i></a>
                      <a href="https://www.whatsapp.com/"><i className="fab fa-whatsapp"></i></a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 2: IND24 Sections */}
              <div className="col-md-4 col-xl-auto">
                <div className="widget widget_nav_menu footer-widget">
                  <h3 className="widget_title">IND24 Sections</h3>
                  <SidebarNav/>
                </div>
              </div>

              {/* Column 3: Topics */}
              <div className="col-md-4 col-xl-auto">
                <div className="widget widget_nav_menu footer-widget">
                  <h3 className="widget_title">Topics</h3>
                  <ul className="menu">
                    <li><a href="#">Politics</a></li>
                    <li><a href="#">Sports</a></li>
                    <li><a href="#">Spiritual</a></li>
                    <li><a href="#">Health & Wellness</a></li>
                    <li><a href="#">Lifestyle</a></li>
                    <li><a href="#">Entertainment/Fashion</a></li>
                  </ul>
                </div>
              </div>

              {/* Column 4: State News */}
              <div className="col-md-4 col-xl-auto">
                <div className="widget widget_nav_menu footer-widget">
                  <h3 className="widget_title">State News</h3>
                  <StatesNav/>
                </div>
              </div>

              {/* Column 5: Company Info */}
              <div className="col-md-4 col-xl-auto">
                <div className="widget widget_nav_menu footer-widget">
                  <h3 className="widget_title">Company Info</h3>
                  <ul className="menu">
                    <li><a href="video.php">Video</a></li>
                    <li><a href="about.php">About Us</a></li>
                    <li><a href="contact-us.php">Contact Us</a></li>
                    <li><a href="privacy-policy.php">Privacy Policy</a></li>
                    <li><a href="terms-conditions.php">Terms & Conditions</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="copyright-wrap">
          <div className="container">
            <div className="row justify-content-between align-items-center">
              <div className="col-lg-5">
                <p className="copyright-text">
                  Copyright <i className="fal fa-copyright"></i> 2025 <a href="index.php">IND 24</a> All Rights Reserved.
                </p>
              </div>
              <div className="col-lg-auto ms-auto d-none d-lg-block">
                <div className="footer-links">
                  <ul>
                    <li><a href="privacy-policy.php">Privacy Policy</a></li>
                    <li><a href="terms-conditions.php">Terms & Conditions</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll Top Button */}
      <div className="scroll-top">
        <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
          <path
            d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
            style={{
              transition: 'stroke-dashoffset 10ms linear 0s',
              strokeDasharray: '307.919, 307.919',
              strokeDashoffset: 307.919,
            }}
          ></path>
        </svg>
      </div>
    </>
  );
};

export default Footer;

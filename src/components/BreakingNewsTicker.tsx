import '../styles/BreakingNewsTicker.css';

import breakingNews from '../data/breakingNews.json'

const BreakingNewsTicker = () => {
	return (
		<>
			<div className="header-top">
				<div className="row align-items-center">
					<div className="col-xl-9">
						<div className="ticker-wrapper">
							<span className="ticker-label">BREAKING NEWS :</span>
							<div className="ticker">
								<div className="ticker-content">


									{breakingNews.map((item) => (
										<span key={item.id} style={{ marginRight: "30px" }}>
											🔴 <a href={item.url}>{item.title}</a>
										</span>
									))}
								</div>
							</div>
						</div>
					</div>

					<div className="col-xl-3 text-end d-none d-xl-block">
						<div className="social-links"><span className="social-title">Follow Us :</span> <a href="https://www.facebook.com/"><i className="fab fa-facebook-f"></i></a> <a href="https://www.twitter.com/"><i className="fa-brands fa-x-twitter"></i></a> <a href="https://www.linkedin.com/"><i className="fab fa-linkedin-in"></i></a> <a href="https://www.instagram.com/"><i className="fab fa-instagram"></i></a> <a href="https://www.youtube.com/"><i className="fab fa-youtube"></i></a></div>
					</div>
				</div>
			</div>
		</>
	)
};

export default BreakingNewsTicker;

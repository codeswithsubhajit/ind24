import { Routes, Route } from 'react-router-dom';
// import Home from '/pages/Home';
import Home from '../pages/Home';
import LiveTV from '../pages/LiveTV';
// import Trending from '../pages/Trending';
// import National from '../pages/National';
// import International from '../pages/International';
// import NotFound from '../pages/NotFound';

const AppRoutes = () => {
  return (
    //  <BrowserRouter basename="/ind24react">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/livetv" element={<LiveTV />} />
      {/* <Route path="/trending" element={<Trending />} />
      <Route path="/national" element={<National />} />
      <Route path="/international" element={<International />} />
      <Route path="*" element={<NotFound />} /> */}
    </Routes>
    // </BrowserRouter>
  );
};

export default AppRoutes;

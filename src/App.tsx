import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import Header from './components/Header';
import Footer from './components/Footer';

// import './styles/global.css';
import './assets/css/app.min.css';
import './assets/css/fontawesome.min.css';
import './assets/css/style.css';
import './assets/css/video.css'

<link href="https://vjs.zencdn.net/8.9.1/video-js.css" rel="stylesheet" />

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <AppRoutes />
        <Footer/>
      </BrowserRouter>
    </>
  );
}

export default App;

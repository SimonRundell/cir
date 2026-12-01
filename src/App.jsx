import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext.jsx';
import { ProgressProvider } from './context/ProgressContext.jsx';
import Header from './components/Header.jsx';
import Ticker from './components/Ticker.jsx';
import PageTabBar from './components/PageTabBar.jsx';
import Footer from './components/Footer.jsx';
import CMFloatAd from './cmFloatAd.jsx';
import HomePage from './pages/HomePage.jsx';
import LearnPage from './pages/LearnPage.jsx';
import ResponsePage from './pages/ResponsePage.jsx';
import PlayPage from './pages/PlayPage.jsx';
import PracticePage from './pages/PracticePage.jsx';
import TipsPage from './pages/TipsPage.jsx';
import GlossaryPage from './pages/GlossaryPage.jsx';

/**
 * Root application component: sets up routing and the shared progress/toast providers,
 * and renders the persistent header, ticker, page-tab bar and footer around each route.
 * @returns {JSX.Element}
 */
export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <ProgressProvider>
          <Header />
          <Ticker />
          <PageTabBar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/response" element={<ResponsePage />} />
            <Route path="/play" element={<PlayPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/tips" element={<TipsPage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
          </Routes>
          <Footer />
          <CMFloatAd />
        </ProgressProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

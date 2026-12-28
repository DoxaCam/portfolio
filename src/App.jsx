
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import FractalPage from './pages/FractalPage.jsx'
import LandingPage from './pages/LandingPage.jsx'
import NampToolPage from './pages/NampToolPage.jsx'

import "./App.css"

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/fractal" element={<FractalPage />} />
        <Route path="/nmapViewer" element={<NampToolPage />} />
      </Routes>
    </BrowserRouter>
  );
}











































































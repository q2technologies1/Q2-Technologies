import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import '../css/bootstrap.min.css';
import '../css/slick.css';
import '../css/slick-theme.css';
import '../css/style.css';

if (window.location.pathname === '/') {
  const heroImagePreload = document.createElement('link');
  heroImagePreload.rel = 'preload';
  heroImagePreload.as = 'image';
  heroImagePreload.href = '/images/banner/banner-1.webp';
  heroImagePreload.fetchPriority = 'high';
  document.head.append(heroImagePreload);
}

createRoot(document.getElementById('root')).render(<App />);

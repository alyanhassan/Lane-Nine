import { createRoot } from 'react-dom/client';
import 'lenis/dist/lenis.css';

import './styles/fonts.css';
import './styles/base.css';
import './styles/chrome.css';
import './styles/hero.css';
import './styles/manifesto.css';
import './styles/stats.css';
import './styles/sessions.css';
import './styles/regulars.css';
import './styles/club.css';
import './styles/contact.css';
import './styles/preloader.css';

import App from './App';

console.log('%cLane Nine %c— made by ALYANHASSAN', 'font:900 14px sans-serif;color:#FF5A3C', 'font:12px monospace');

// No StrictMode: the scroll motion attaches to the rendered page once.
createRoot(document.getElementById('root')!).render(<App />);

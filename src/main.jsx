import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import './edition.css';
import './window.css';
import './motion.css';
import './choices.css';
import './weather.css';
import './entrance.css';
import './refinement.css';
import './components/directory.css';
import './v4.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
if (import.meta.env.DEV && (location.pathname === '/type-lab' || location.search.includes('study='))) {
    import('./dev/TypeLab').then(({ TypeLab }) => root.render(<TypeLab />));
} else {
    root.render(<React.StrictMode><App /></React.StrictMode>);
}

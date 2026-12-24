import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';

/* The new "שובל של אור" landing page lives on /or. Everything else is the
   original site. Each one is loaded on demand so their styles never mix. */
// The 'שובל של אור' page is the main site. The previous site stays on /old.
const isOld = window.location.pathname.replace(/\/+$/, '') === '/old';
const Page = lazy(() => (isOld ? import('./App') : import('./pages/or/OrPage')));

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

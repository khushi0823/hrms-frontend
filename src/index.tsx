import React from 'react'; //Needed for JSX to work
import ReactDOM from 'react-dom/client'; //Provides methods to render React components into the DOM.
import './index.css';//Global CSS for the app
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
reportWebVitals();


// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import App from './App';
// import reportWebVitals from './reportWebVitals';

// const root = ReactDOM.createRoot(
//   document.getElementById('root') as HTMLElement
// );
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// // Pass console.log to reportWebVitals
// reportWebVitals(console.log);

// index.tsx or main entry
// import reportWebVitals from './reportWebVitals';

// reportWebVitals(metric => {
//   // Only log main metrics
//   if (metric.name === 'LCP' || metric.name === 'CLS' || metric.name === 'FID') {
//     console.log(`${metric.name}: ${metric.value}`);
//   }
// });


// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App";
// import reportWebVitals from "./reportWebVitals";

// const root = ReactDOM.createRoot(document.getElementById("root")!);
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// // Log all key metrics
// reportWebVitals(metric => {
//   console.log(`${metric.name}: ${metric.value}`);
// });



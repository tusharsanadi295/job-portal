import React from "react";
import ReactDOM from "react-dom/client"; // ✅ This is important
import App from "./App";
import { BrowserRouter } from "react-router-dom";

// CSS imports
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './index.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'animate.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);


root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

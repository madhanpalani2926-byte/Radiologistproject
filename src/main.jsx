import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import Home from "./Home/Home";






createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
    <Home/>
      
    </BrowserRouter>
  </StrictMode>
);
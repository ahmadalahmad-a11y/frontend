import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router } from "react-router-dom";
import MenuContext from "./Context/MenuContext.jsx";
// import "react-loading-skeleton/dist/skeleton.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MenuContext>
      <Router>
        <App />
      </Router>
    </MenuContext>
  </StrictMode>,
);

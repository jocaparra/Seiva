import React from "react";
import { createRoot } from "react-dom/client";
import App from "./home/Home.jsx"; // landing v4 (a versão anterior continua em ./App.jsx)
import "./index.css";
createRoot(document.getElementById("root")).render(<App />);

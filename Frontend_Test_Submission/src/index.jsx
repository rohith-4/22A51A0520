import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

// expose token for the logger (no console)
window.__LOG_API_TOKEN__ = process.env.REACT_APP_LOG_API_TOKEN;

const root = createRoot(document.getElementById("root"));
root.render(<App />);

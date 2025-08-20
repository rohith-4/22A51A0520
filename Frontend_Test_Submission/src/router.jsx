import React from "react";
import { createBrowserRouter } from "react-router-dom";
import ShortenerPage from "./pages/ShortenerPage";
import StatsPage from "./pages/StatsPage";
import Redirector from "./pages/Redirector";

const router = createBrowserRouter([
  { path: "/", element: <ShortenerPage /> },
  { path: "/stats", element: <StatsPage /> },
  { path: "/:code", element: <Redirector /> }
], { basename: "/" }); // runs at http://localhost:3000

export default router;

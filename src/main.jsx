import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { Router } from "./pages/router/Router";
import AOS from "aos";
import "aos/dist/aos.css";
import AuthProvider from "./pages/contexts/AuthProvider";

AOS.init();
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={Router}></RouterProvider>
    </AuthProvider>
  </StrictMode>
);

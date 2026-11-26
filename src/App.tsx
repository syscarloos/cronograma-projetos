import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";

import "./App.css";

import Home from "./pages/Home/Home.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  }
])

createRoot(document.getElementById("root")! as HTMLElement).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
)
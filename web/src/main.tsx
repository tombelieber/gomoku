import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

// Prevent accidental iOS standalone PWA pinch/gesture zoom trapping the viewport.
const blockGesture = (event: Event) => event.preventDefault();
document.addEventListener("gesturestart", blockGesture, { passive: false });
document.addEventListener("gesturechange", blockGesture, { passive: false });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

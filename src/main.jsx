import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import BachelorSpeedrun from "./BachelorSpeedrun.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BachelorSpeedrun />
  </StrictMode>,
);

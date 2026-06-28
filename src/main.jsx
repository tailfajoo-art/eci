// import { StrictMode } from 'react'
import { createRoot } from "react-dom/client";
import "./reactworks/index.css";
import App from "./tip-calculator/App";
// import StarRating from "./usepopcorn/StarRating";

createRoot(document.getElementById("root")).render(
  // <StrictMode></StrictMode>
  <>
    {/* <StarRating stars={7} stroke={"orange"} fill={"white"} /> */}
    <App />
  </>,
);

import { createRoot } from "react-dom/client";
import App from "./App";

window.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("root");
  const root = createRoot(container);
  root.render(<App />);
});

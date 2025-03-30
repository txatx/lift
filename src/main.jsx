import React from "react";
import { createRoot } from "react-dom/client";

import Setup from "setup";

const container = document.getElementById("root");
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <Setup />
  </React.StrictMode>
);

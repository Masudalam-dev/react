import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import * as App from "./App";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App.Header />
        <App.Note />
        <App.Copyright />
    </StrictMode>,
)
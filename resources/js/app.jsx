import React from "react";
import ReactDOM from "react-dom/client";
import "../css/app.css"; // Tailwind CSS
import GeoExplorer from "./components/GeoExplorer";

function App() {
    return (
        <GeoExplorer />
    );
}

ReactDOM.createRoot(document.getElementById("app")).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);

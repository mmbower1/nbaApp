import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

//components
import Card from "./components/card/Card";
import League from "./components/league/League";
import Loading from "./components/loading/Loading";
import Navigation from "./components/navigation/Navigation";
import Player from "./components/player/Player";
import Roster from "./components/roster/Roster";
import Row from "./components/row/Row";
import Standings from "./components/standings/Standings";

export { Card, League, Loading, Navigation, Player, Roster, Row, Standings };

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

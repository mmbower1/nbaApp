import React from "react";
import { Route, Routes } from "react-router-dom";
import { Roster, League, Player, Navigation, Standings } from "./main.jsx";

const AllRoutes = () => {
  return (
    <div>
      <Navigation />
      <Routes>
        <Route path="/" element={<League />} />
        <Route path="/:team" element={<Roster />} />
        <Route path="/player/:playerid" element={<Player />} />
        <Route path="/standings/:season" element={<Standings />} />
      </Routes>
    </div>
  );
};

export default AllRoutes;

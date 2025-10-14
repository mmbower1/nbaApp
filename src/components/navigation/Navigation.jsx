import React from "react";
import "./Navigation.css";
import { Link } from "react-router-dom";
import nba_logo from "../../assets/nba_logo.jpg";

const Navigation = () => {
  return (
    <nav className="nav">
      <img src={nba_logo} />
      <Link to="/">
        <span>League</span>
      </Link>
      <Link to="/standings/2025">
        <span>Standings</span>
      </Link>
    </nav>
  );
};

export default Navigation;

import React from "react";
import { useState, useEffect } from "react";
import { nbaAPI } from "../../api";
import Card from "../card/Card";
import "./League.css";

const League = () => {
  const [leagueData, setLeagueData] = useState([]);
  const [initialTeams, setInitialTeams] = useState(leagueData);
  const [filteredResults] = useState(undefined);

  const apiKey = "38b7b50e498e4551ae05c156c10c9a09";
  let data = `${nbaAPI}/teams?key=${apiKey}`;

  useEffect(() => {
    const nbaData = async () => {
      try {
        const response = await fetch(data);
        const leagueInfo = await response.json();
        // console.log(leagueInfo);
        setLeagueData(leagueInfo);
      } catch (err) {
        console.log(err);
      }
    };
    nbaData();
  }, [data]);

  let allTeams = leagueData;
  let displayData = allTeams;
  let sortTeams = leagueData?.sort((a, b) => a.Key.localeCompare(b.Key));
  let east = leagueData?.filter((team) => team.Conference === "Eastern");
  let atlantic = east?.filter((team) => team.Division === "Atlantic");
  let central = east?.filter((team) => team.Division === "Central");
  let southeast = east?.filter((team) => team.Division === "Southeast");
  let west = leagueData?.filter((team) => team.Conference === "Western");
  let southwest = west?.filter((team) => team.Division === "Southwest");
  let northwest = west?.filter((team) => team.Division === "Northwest");
  let pacific = west?.filter((team) => team.Division === "Pacific");

  const handleChange = (e) => {
    setInitialTeams(e.target.value);
  };

  if (initialTeams === "All") {
    displayData = sortTeams;
  }

  if (initialTeams === "East") {
    displayData = east;
  }

  if (initialTeams === "Atlantic") {
    displayData = atlantic;
  }

  if (initialTeams === "Central") {
    displayData = central;
  }

  if (initialTeams === "Southeast") {
    displayData = southeast;
  }

  if (initialTeams === "West") {
    displayData = west;
  }

  if (initialTeams === "Northwest") {
    displayData = northwest;
  }

  if (initialTeams === "Southwest") {
    displayData = southwest;
  }

  if (initialTeams === "Pacific") {
    displayData = pacific;
  }

  return (
    <div className="container">
      <label>
        <select value={filteredResults} onChange={handleChange}>
          <option multiple={false} value={"All"}>
            All
          </option>
          <option multiple={false} value={"East"}>
            Eastern Conference
          </option>
          <option multiple={false} value={"Atlantic"}>
            Atlantic Divison
          </option>
          <option multiple={false} value={"Central"}>
            Central Divison
          </option>
          <option multiple={false} value={"Southeast"}>
            Southeast Divison
          </option>
          <option multiple={false} value={"West"}>
            Western Conference
          </option>
          <option multiple={false} value={"Northwest"}>
            Northwest Divison
          </option>
          <option multiple={false} value={"Pacific"}>
            Pacific Divison
          </option>
          <option multiple={false} value={"Southwest"}>
            Southwest Division
          </option>
        </select>
      </label>
      {displayData?.map(
        ({
          City,
          HeadCoach,
          // QuaternaryColor,
          // TertiaryColor,
          WikipediaLogoUrl,
          Name,
          // Conference,
          // Division,
          Key,
          PrimaryColor,
          SecondaryColor,
        }) => (
          <Card
            key={Key}
            // style={{ backgroundColor: black }}
          >
            <div
              className="league-info"
              style={{ backgroundColor: "#" + PrimaryColor }}
            >
              <a style={{ color: "#" + SecondaryColor }} href={`/${Key}`}>
                <h2>
                  <br />
                  {City} {Name}
                </h2>

                <h2
                  style={{
                    color: "#" + SecondaryColor,
                    backgroundColor: "#" + PrimaryColor,
                    fontSize: "20px",
                  }}
                >
                  Head Coach: {HeadCoach}
                </h2>
                <img
                  className="team-photo"
                  src={WikipediaLogoUrl}
                  alt="All teams in the NBA"
                />
              </a>
              <br />
            </div>
          </Card>
        )
      )}
    </div>
  );
};

export default League;

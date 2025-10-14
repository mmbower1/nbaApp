import React from "react";
import "./Roster.css";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { nbaAPI } from "../../api";

import Card from "../card/Card";
import Loading from "../loading/Loading";

const TeamRoster = () => {
  const [roster, setRoster] = useState();

  const apiKey = "ba8052560322412eb283a10adac8e190";

  const params = useParams();

  const obj = new URLSearchParams(params);
  const team = obj.get("team");

  let result = `${nbaAPI}/Players/${team}?key=${apiKey}`;

  useEffect(() => {
    const rosterData = async () => {
      try {
        const response = await fetch(result);
        let rosterInfo = await response.json();
        setRoster(rosterInfo);
      } catch (error) {
        console.log(error);
      }
    };
    rosterData();
  }, []);

  let active = roster
    ?.filter((status) => status.Status === "Active")
    .sort((a, b) => a.Jersey - b.Jersey);

  if (!roster) return <Loading />;

  return (
    <div className="team-container">
      {active?.map(
        ({ Jersey, FirstName, LastName, PlayerID, Position, PhotoUrl }) => (
          <Card key={PlayerID}>
            <a href={`/player/${PlayerID}`}>
              <img src={PhotoUrl} alt="Player screenshot" />
              <h2>
                {FirstName} {LastName}
              </h2>
              <h4>#{Jersey}</h4>
              <h5>{Position}</h5>
            </a>
          </Card>
        )
      )}
    </div>
  );
};

export default TeamRoster;

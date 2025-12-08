import React from "react";
import Jumbotron from "../../components/Jumbotron";
import Airline from "../../components/Airline";
import { Administration } from "../../components/Administration/Administration";
import { Version } from "../../components/Version/Version";

export const HomePage = () => {
  return (
    <div className="container">
      <div>
        <Jumbotron
          administration={<Administration name="Tom Jones" />}
          version={<Version current="1.1.0" />}
        />
      </div>
      <div className="row">
        <Airline
          name={"American Airlines"}
          path={"/american-airlines/bidtypes"}
        />
        <Airline
          name={"Alaska Airlines"}
          path={"/alaska-airlines/bidtypes"}
        />
        <Airline
          name={"Frontier Airlines"}
          path={"/frontier-airlines/bidtypes"}
        />
        <Airline name={"UPS"} path={"/ups/bidtypes"} />
        <Airline name={"UPS Admin"} path={"/ups/admin"} />
        <Airline name={"JetBlue Airlines"} path={"/jetblue-airlines/bidtypes"} />
        <Airline name={"Allegiant Air"} path={"/currency-converter-results"} />
      </div>
    </div>
  );
};
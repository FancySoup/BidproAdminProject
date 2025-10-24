import React from "react";
import Administration from "../Administration";
import Version from "../Version";


export const Jumbotron = () => {
  return (
    <div className="container-fluid bg-secondary">
      <div className="row m-2 mt-0">
        <div className="col-4 ">
          <Administration />
        </div>
        <div className="col-6 mt-3">
          <Version />
        </div>
      </div>
    </div>
  );
};

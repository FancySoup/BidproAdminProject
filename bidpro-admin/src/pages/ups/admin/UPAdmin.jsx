import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PilotRoster } from "../../../components/PilotRoster/PilotRoster";
import { QuaryInput as QueryInput } from "../../../components/QueryInput/QuaryInput";
import { QueryResults } from "../../../components/QueryResults/QueryResults";

export const UPAdmin = () => {
  const [isActive, setIsActive] = useState(true);

  return (
    <div className="container">
      <div className="row mt-3">
        <div className="col">
          <PilotRoster />
        </div>
        <div className="row">
          <div className="col-6">
            <div className="border rounded p-3">
              <QueryInput onQuery={setIsActive} />
              <div className="my-3" />
              <QueryResults isActive={isActive} />
            </div>
          </div>
        </div>
      </div>

      <Link to="/">Home</Link>
    </div>
  );
};

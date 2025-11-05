import React, { useState } from "react";
import { QuaryInput } from "../../components/QueryInput/QuaryInput";
import { QueryResults } from "../../components/QueryResults/QueryResults";

export default {
  title: "Components/QueryResults",
  component: QueryResults,
};

const Template = (args) => {
  const [isActive, setIsActive] = useState(true);

  return (
    <>
      <div className="row">
        <div className="col mb-3">
          <QuaryInput onQuery={setIsActive} />
        </div>
      </div>
      <div className="row">
        <div className="col mb-3">
          <QueryResults {...args} isActive={isActive} />
        </div>
      </div>
    </>
  );
};

export const Default = Template.bind({});
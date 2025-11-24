import React from "react";
import { Jumbotron } from "./Jumbotron";
import { Administration } from "../Administration/Administration";
import { Version } from "../Version/Version";

export default {
  title: "Components/Jumbotron",
  component: Jumbotron,
  argTypes: {
    administrationName: { control: "text" },
    versionCurrent: { control: "text" },
  },
};

const Template = (args) => (
  <div className="container">
    <Jumbotron
      administration={<Administration name={args.administrationName} />}
      version={<Version current={args.versionCurrent} />}
    />
  </div>
);

export const ExampleWithAdminAndVersion = Template.bind({});
ExampleWithAdminAndVersion.args = {
  administrationName: "Tom Jones",
  versionCurrent: "1.0.1",
};

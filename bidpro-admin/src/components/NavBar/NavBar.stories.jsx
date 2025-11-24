import React from "react";
import { NavBar } from "./NavBar";
import { BrowserRouter as Router } from "react-router-dom";

export default {
  title: "Components/NavBar",
  component: NavBar,
  argTypes: {
    dropDowns: { control: "object" },
  },
};

const Template = (args) => (
  <Router>
    <nav className="navbar navbar-expand-lg navbar-dark bg-light">
      <div className="container-fluid ps-0">
        <NavBar {...args} />;
      </div>
    </nav>
  </Router>
);

export const Default = Template.bind({});
Default.args = {
  dropDowns: [
    {
      airlineName: "American Airlines",
      bidTypesPath: "/american-airlines/bid-types",
      pilotsPath: "/american-airlines/pilots",
    },
    {
      airlineName: "Alaska Airlines",
      bidTypesPath: "/alaska-airlines/bid-types",
      pilotsPath: "/alaska-airlines/pilots",
    },
    {
      airlineName: "Frontier Airlines",
      bidTypesPath: "/frontier-airlines/bid-types",
      pilotsPath: "/frontier-airlines/pilots",
    },
        {
      airlineName: "UPS",
      bidTypesPath: "/ups/bid-types",
      pilotsPath: "/ups/pilots",
    },
  ],
};

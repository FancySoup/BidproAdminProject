import React from "react";
import { BidTypesList } from "./BidTypesList";

export default {
  title: "Components/BidTypesList",
  component: BidTypesList,
};

const Template = (args) => <BidTypesList {...args} />;

export const Default = Template.bind({});
Default.args = {
  bidTypes: [
    {
      id: 1,
      airline: "AA",
      seat: "CAPTAIN",
      fleet: "73G",
      domicile: "SEA",
      status: "CURRENT",
      numOfBidPeriods: 3,
      lastImported: new Date().toString(),
    },
    {
      id: 2,
      airline: "AA",
      seat: "CAPTAIN",
      fleet: "73G",
      domicile: "GEG",
      status: "CURRENT",
      numOfBidPeriods: 2,
      lastImported: new Date().toString(),
    },
  ],
};

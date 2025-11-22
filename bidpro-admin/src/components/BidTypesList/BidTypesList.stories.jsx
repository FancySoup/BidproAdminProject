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
      id: 6,
      airline: "AA",
      fleet: "73G",
      seat: "FO",
      domicile: "LAX",
      status: "0",
      numBidPeriods: 1,
      importedOn: "Nov 1 2017 12:00AM",
    },
    {
      id: 7,
      airline: "FT",
      seat: "CA",
      domicile: "DFW",
      fleet: "737",
      status: "Pending",
      numBidPeriods: 2,
      importedOn: "Nov 15 2024 3:45PM",
    },
        {
      id: 7,
      airline: "DW",
      seat: "CA",
      domicile: "DFW",
      fleet: "763",
      status: "Pending",
      numBidPeriods: 2,
      importedOn: "Nov 15 2024 3:45PM",
    },
            {
      id: 7,
      airline: "DW",
      seat: "CA",
      domicile: "DFW",
      fleet: "763",
      status: "Pending",
      numBidPeriods: 2,
      importedOn: "Nov 15 2024 3:45PM",
    },
            {
      id: 7,
      airline: "DW",
      seat: "CA",
      domicile: "DFW",
      fleet: "763",
      status: "Pending",
      numBidPeriods: 2,
      importedOn: "Nov 15 2024 3:45PM",
    },
            {
      id: 7,
      airline: "DW",
      seat: "CA",
      domicile: "DFW",
      fleet: "763",
      status: "Pending",
      numBidPeriods: 2,
      importedOn: "Nov 15 2024 3:45PM",
    },
  ],
};

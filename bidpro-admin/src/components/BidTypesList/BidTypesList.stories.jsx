import React from "react";
import { BidTypesList } from "./BidTypesList";
import { Provider } from "react-redux";

export default {
  title: "Components/BidTypesList",
  component: BidTypesList,
};

//Mock up store

const store = {
  getState: () => ({
    bidTypes: { 
      bidTypes: []
    },
  }),
  subscribe: () => 0,
};

const Template = (args) => (
  <Provider store={store}>
    <BidTypesList {...args} />
  </Provider>
);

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

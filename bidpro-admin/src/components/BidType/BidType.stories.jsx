import React from "react";
import { BidType } from "./BidType";

export default {
    title: "Components/BidType",
    component: BidType
}

const Template = (args) => <BidType {...args} />

export const Default = Template.bind({});
Default.args = {
    id: 6,
    airline: "AA",
    fleet: "73G",
    seat: "FO",
    domicile: "LAX",
    status: "0",
    numBidPeriods: 1,
    importedOn: "Nov 1 2017 12:00AM"
};

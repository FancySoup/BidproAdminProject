import React from "react";
import { BidType } from "./BidType";

export default {
    title: "Components/BidType",
    component: BidType
}

const Template = (args) => <BidType {...args} />

export const Default = Template.bind({});
Default.args = {
    id: 1,
    airline: "American Airlines",
    fleet: "73G",
    seat: "Captain",
    domicile: "ANC",
    status: "Current",
    numBidPeriods: 1,
    importedOn: "Nov 1 2017 12:00AM"
};

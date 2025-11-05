import React from "react";
import { PilotRoster } from "./PilotRoster";

export default {
    title: "Components/PilotRoster",
    component: PilotRoster
}

const Template = (args) => <PilotRoster {...args} />

export const Default = Template.bind({});
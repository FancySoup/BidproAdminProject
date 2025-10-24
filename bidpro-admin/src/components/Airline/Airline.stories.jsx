import React from "react";
import { Airline } from "./Airline";

export default {
    title: "Components/Airline",
    component: Airline
}

const Template = (args) => <Airline {...args}/>

export const ExampleWithName = Template.bind({});
ExampleWithName.args = {
    
}
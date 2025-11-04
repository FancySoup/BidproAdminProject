import React from "react";
import { NavBarDropDown } from "./NavBarDropDown";

export default {
    title: "Components/NavBarDropDown",
    component: NavBarDropDown
}

const Template = (args) => <NavBarDropDown {...args}/>

export const ExampleWithAirline = Template.bind({});
ExampleWithAirline.args = {
    airline: "American Airlines",
}
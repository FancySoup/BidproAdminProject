import React from "react";
import { ContactOutput } from "./ContactOutput";

export default {
  title: "Components/ContactOutput",
  component: ContactOutput,
};

const Template = (args) => <ContactOutput {...args} />;

export const WithSubmittedForm = Template.bind({});
WithSubmittedForm.args = {
  contact: {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    phonenumber: "555-555-5555",
  },
};

export const Empty = Template.bind({});
Empty.args = {
  contact: null,
};

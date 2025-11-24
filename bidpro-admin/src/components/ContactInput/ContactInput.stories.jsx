import React from "react";
import { ContactInput } from "./ContactInput";

export default {
  title: "Components/ContactInput",
  component: ContactInput,
};

const Template = (args) => (
<ContactInput {...args} />
);

export const EditableFormName = Template.bind({});
EditableFormName.args = {
  formName: "Form Name",
};

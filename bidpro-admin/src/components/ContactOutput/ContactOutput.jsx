import PropTypes from "prop-types";
import React from "react";

export const ContactOutput = ({ contact }) => {
  return (
    <div className={contact ? "card mt-3" : ""}>
      <p>{contact ? contact.name : ""}</p>
      <p>{contact ? contact.email : ""}</p>
      <p>{contact ? contact.phonenumber : ""}</p>
    </div>
  );
};

ContactOutput.propTypes = {
  contact: PropTypes.shape({
    name: PropTypes.string,
    email: PropTypes.string,
    phonenumber: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  }),
};

ContactOutput.defaultProps = {
  contact: null,
};

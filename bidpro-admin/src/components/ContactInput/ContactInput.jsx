import React, { useState } from "react";
import PropTypes from "prop-types";

export const ContactInput = ({addContact, formName}) => {
  const [contactInfo, setContactInfo] = useState({
    name: "",
    email: "",
    phonenumber: "",
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    addContact(contactInfo);
  }

  const handleChange = (event) => {
    setContactInfo({...contactInfo, [event.target.name]: event.target.value})
  }

  return (
    <div className="form-group">
      <form onSubmit={handleSubmit}>
        <div>
          <h3>{formName}</h3>
        </div>
        <div className="mt-1">
          <input
            type="text"
            placeholder="Name"
            className="form-control"
            name="name"
            value={contactInfo.name}
            onChange={e => handleChange(e)}
          />
        </div>
        <div className="mt-1">
          <input
            type="email"
            placeholder="Email"
            name="email"
            className="form-control"
            value={contactInfo.email}
             onChange={e => handleChange(e)}
          />
        </div>
        <div className="mt-1">
          <input
            type="number"
            placeholder="Phone Number"
            name="phonenumber"
            className="form-control"
            value={contactInfo.phonenumber}
             onChange={e => handleChange(e)}
          />
        </div>
        <div className="mt-1">
          <button className="btn btn-primary">Submit Contact</button>
        </div>
      </form>
    </div>
  );
};

ContactInput.propTypes = {
  addContact: PropTypes.func.isRequired,
  formName: PropTypes.string,
};
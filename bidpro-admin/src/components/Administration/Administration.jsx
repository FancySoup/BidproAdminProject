import React from "react";
import PropTypes from "prop-types";
// View component that Displays administration header and subtext

export const Administration = ({name}) => {
  return (
    <>
        <div className="col-xs-6 col-lg-8 ">
          <h1 className="display-3">ADMINISTRATION</h1>
          <p className="lead">
            Hello {name}! A website dedicated to the administration of
            Airline data.
          </p>
        </div>
    </>
  );
};

Administration.propTypes = {
  name: PropTypes.string,
}
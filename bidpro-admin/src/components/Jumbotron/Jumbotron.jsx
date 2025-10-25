import React, { version } from "react";

import PropTypes from "prop-types";

export const Jumbotron = ({administration, version}) => {
  return (
    <div className="row jumbotron mt-3">
         {administration}
         {version}
    </div>
  );
};



// Jumbotron.propTypes = {
//   administration: PropTypes.element,
//   version: PropTypes.element,
// }
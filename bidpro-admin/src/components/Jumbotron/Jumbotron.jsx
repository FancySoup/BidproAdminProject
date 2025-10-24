import React, { version } from "react";

import PropTypes from "prop-types";

export const Jumbotron = ({administration, version}) => {
  return (
    <div className="jumbotron mt-3">
      <section className="row">
         {administration}
         {version}
      </section>
    </div>
  );
};



// Jumbotron.propTypes = {
//   administration: PropTypes.element,
//   version: PropTypes.element,
// }
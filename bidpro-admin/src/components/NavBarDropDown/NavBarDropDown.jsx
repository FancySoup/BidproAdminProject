import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

export const NavBarDropDown = ({ airlineName, bidTypesPath, pilotsPath }) => {
  return (
    <li className="nav-item dropdown d-inline-block">
      <a
        className="navl-link dropdown-toggle text-white"
        href="/"
        id="navbarDropdown"
        role="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {airlineName}
      </a>
      <ul
        className="dropdown-menu dropdown-menu-end"
        aria-labelledby="navbarDropdown"
      >
        <li>
          <Link className="dropdown-item" to={bidTypesPath}>
            BidTypes
          </Link>
        </li>
        <div className="dropdown-divider"></div>
        <li>
          <Link className="dropdown-item" to={pilotsPath}>
            Pilots
          </Link>
        </li>
      </ul>
    </li>
  );
};

NavBarDropDown.propTypes = {
  airlineName: PropTypes.string.isRequired,
  bidTypesPath: PropTypes.string,
  pilotsPath: PropTypes.string,
};

NavBarDropDown.defaultProps = {
  airlineName: "American Airlines",
  bidTypesPath: "/",
  pilotsPath: "/pilots",
};

import React, { useState } from "react";
import PropTypes from "prop-types";

export const NavBarDropDown = ({ airline }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li className="nav-item dropdown">
      <a
        className="nav-link dropdown-toggle text-white"
        href="#"
        role="button"
        onClick={(e) => {
          e.preventDefault();
          setIsOpen(!isOpen);
        }}
        aria-expanded={isOpen}
      >
        {airline}
      </a>
      <ul className={`dropdown-menu ${isOpen ? "show" : ""}`}>
        <li>
          <a className="dropdown-item" href="#">
            BidTypes
          </a>
        </li>
        <div className="dropdown-divider"></div>
        <li>
          <a className="dropdown-item" href="#">
            Pilots
          </a>
        </li>
      </ul>
    </li>
  );
};

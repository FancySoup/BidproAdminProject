import React, { useState } from "react";
import PropTypes from "prop-types";
import { NavBarDropDown } from "../NavBarDropDown/NavBarDropDown";

export const NavBar = ({ navBarDropDown }) => {
  return (
    <>
      <nav className="navbar navbar-expand ">
        <div className="container-fluid ">
          <div className="collapse navbar-collapse ">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item dropdown " ></li>
              <NavBarDropDown airline={"American Airlines"} />
              <NavBarDropDown airline={"Alaska Airlines"} />
              <NavBarDropDown airline={"JetSuite"} />
              <NavBarDropDown airline={"UPS"} />
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

import React from "react";
import { Logo } from "../Logo/Logo.jsx";
import { NavBar } from "../NavBar/NavBar.jsx";
import { Link } from "react-router-dom";

// View Component that displays the Header section of the application

export const Header = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-light">
        <div className="container-fluid ps-0">
          <Link to="/">
            <Logo />
          </Link>
        </div>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
        <span className="navbar-toggler-icon"></span>
        </button>

        <div className="col-8">
          <NavBar dropDowns={
            [
              {
                airlineName: "American Airlines",
                bidTypesPath: "/american-airlines/bid-types",
                pilotsPath: "/american-airlines/pilots",
              },
                            {
                airlineName: "Alaska Airlines",
                bidTypesPath: "/alaska-airlines/bid-types",
                pilotsPath: "/alaska-airlines/pilots",
              },
                            {
                airlineName: "Frontier Airlines",
                bidTypesPath: "/frontier-airlines/bid-types",
                pilotsPath: "/frontier-airlines/pilots",
              },
                            {
                airlineName: "UPS",
                bidTypesPath: "/ups/bid-types",
                pilotsPath: "/ups/pilots",
              },
            ]

          } />
        </div>
      </nav>
    </>
  );
};

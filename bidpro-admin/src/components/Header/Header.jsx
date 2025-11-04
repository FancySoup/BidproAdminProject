import React from "react";
import { Logo } from "../Logo/Logo.jsx";
import { NavBar } from "../NavBar/NavBar.jsx";

// View Component that displays the Header section of the application

export const Header = () => {
  return <>
  <div className="container-fluid">
    <div className="row bg-primary ">
      <div className="col-4 p-0">
      <Logo />
      </div>
      <div className="col-8">
        <NavBar />
      </div>
    </div>
  </div>
  
  </>;
};
 
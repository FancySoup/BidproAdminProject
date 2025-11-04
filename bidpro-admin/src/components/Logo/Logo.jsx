import React from "react";
import { Link } from "react-router-dom";

// View Component that displays the Header section of the application

export const Logo = () => {
  return <> 
    <Link to="/">
    <img src="/BidProLogo.png" alt="Application Logo"/>
  </Link>
  </>
};

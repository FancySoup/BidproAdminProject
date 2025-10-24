import React from "react";
import { Link } from "react-router-dom";
import Jumbotron from "../../components/Jumbotron";
import Airline from "../../components/Airline";
export const HomePage = () => {
  return <div>
    <Jumbotron />
    <Airline />
  </div>;
};

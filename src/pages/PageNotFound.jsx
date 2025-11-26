import React from "react";
import { Link } from "react-router-dom";
import pagenotfound from "../assets/pagenotfound.jpg";

const PageNotFound = () => {
  return (
    <div>
      <img src={pagenotfound} alt="Page Not Found" className="img-fluid" />
      <p className="text-center">
        <Link to="/" className="btn btn-danger">
          Goto Home Page
        </Link>
      </p>
    </div>
  );
};

export default PageNotFound;

import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const handleSearch = (e) => {
    e.preventDefault();
    const queryTerm = e.target.search.value;
    e.target.reset();
    return navigate(`/search?q=${queryTerm}`);
  };
  return (
    <nav className="navbar navbar-expand-md fixed-top bg-primary navbar-dark">
      <div className="container-fluid">
        <NavLink to="/" className="navbar-brand mx-3 ">
          <i className="bi bi-film"></i> ThiraiUlagam{" "}
        </NavLink>
        <button
          className="navbar-toggler navbar "
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav me-auto mb-2 mb-md-0 mx-5 option">
            <li className="nav-item">
              <NavLink to="/" className="nav-link ">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/toprated" className="nav-link">
                Top Rated
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/popular" className="nav-link">
                Popular
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/upcoming" className="nav-link">
                Upcoming
              </NavLink>
            </li>
          </ul>

          <form onSubmit={handleSearch} className="d-flex">
            <input
              className="form-control mx-3"
              type="search"
              placeholder="Search"
              name="search"
            />
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Header;

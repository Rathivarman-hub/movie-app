import React from "react";
import emptyimage from "../assets/Empty Background.png";
import { Link } from "react-router-dom";

const card = ({ movie }) => {
  const {
    poster_path,
    backdrop_path,
    id,
    overview,
    title,
    vote_average,
    vote_count,
  } = movie;
  const image = poster_path
    ? `https://image.tmdb.org/t/p/original${poster_path}`
    : emptyimage;
  return (
    <div className="col p-2">
      <div className="card shadow-sm" title={title}>
        <img src={image} className="card-im-top" />
        <div className="card-body">
          <h5 className="text-primary text-truncate-1">{title}</h5>
          <p className="text-truncate-2">{overview}</p>
          <div className="d-flex justify-content-between align-items-center">
            <Link
              to={`/movie/${id}`}
              className="btn btn-sm btn-outline-primary stretched-link"
            >
              Read More
            </Link>
            <small>
              <i className="bi bi-star-fill text-warning"></i>
              {vote_average} | {vote_count} review
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default card;

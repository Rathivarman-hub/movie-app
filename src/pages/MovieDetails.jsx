import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import emptyimage from "../assets/Empty Background.png";
import { Timeconverting } from "../time/Timeconverting";

const MovieDetails = () => {
  const [movie, setMovie] = useState({});
  const params = useParams();
  const key = import.meta.env.VITE_API_KEY;
  const image = movie.poster_path
    ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
    : emptyimage;
  const url = `https://api.themoviedb.org/3/movie/${params.id}?api_key=${key}`;
  useEffect(() => {
    async function fetchmovieDetails() {
     fetch(url)
        .then((res) => res.json())
        .then((data) => setMovie(data))
        console.log(data);
    }
    fetchmovieDetails();
  },[url]);
  useEffect(() => {
    document.title = `${movie.title}`;
  }, [movie.title]);
  return (
    <main className="container">
      <h5 className="text-danger border-bottom mb-3">{movie.title}</h5>
      <div className="row">
        <div className="col-md-4">
          <img src={image} className=" img-thumbnail" />
        </div>
        <div className="col-md-8">
          <h3 className="text-primary">{movie.title}</h3>
          <p className="mt-3">{movie.overview}</p>
          {movie.genres ? (
            <p className="d-flex gap-3">
              {movie.genres.map((genre) => (
                <span key={genre.id} className="badge bg-danger">
                  {genre.name}
                </span>
              ))}
            </p>
          ) : (
            ""
          )}
          <p className="mt-2">
            <i className="bi bi-star-fill text-warning"></i>
            {movie.vote_average} |{" "}
            <i className="bi-people-fill text-success"></i>
            {movie.vote_count} review
          </p>
          <table className="table table-bordered w-50 mt-2">
            <tbody>
              <tr>
                <th>Runtime</th>
                <td>{Timeconverting(movie.runtime)}</td>
              </tr>
              <tr>
                <th>Budget</th>
                <td>{movie.budget}</td>
              </tr>
              <tr>
                <th>Revenue</th>
                <td>{movie.revenue}</td>
              </tr>
              <tr>
                <th>Release date</th>
                <td>{movie.release_date}</td>
              </tr>
            </tbody>
          </table>
          <a
            href={`https://www.imdb.com/title/${movie.imdb_id}/`}
            target="_blank"
            className="btn btn-warning text-dark"
          >
            {""}View in IMDB
          </a>
        </div>
      </div>
    </main>
  );
};

export default MovieDetails;

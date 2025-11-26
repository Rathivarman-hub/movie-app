import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../component/Card";
import UseFetch from "../hooks/UseFetch";

const MovieList = ({ title, apiPath }) => {
  const { data: movies } = UseFetch({ apiPath });
  const navigate = useNavigate();
  return (
    <div>
      <main className="container">
        {title == "Greatest Movies" ? (
          <div className="bg-body-tertiary p-5 border mb-5">
            <h3 className="text-primary">ThiraiUlagam</h3>
            <p className="lead">
              Discover movies you&apos;ll love with personalized suggestions,
              curated collections, and quick searches your guide to finding
              great films
            </p>
            <button
              className="btn btn-primary"
              onClick={() => {
                navigate("/upcoming");
              }}
            >
              Explore Now
            </button>
          </div>
        ) : null}
        <h4 className="text-danger py-2 border-bottom">{title}</h4>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3">
          {movies.map((movie) => {
            return <Card key={movie.id} movie={movie} />;
          })}
        </div>
      </main>
    </div>
  );
};

export default MovieList;

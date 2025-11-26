import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Card from "../component/Card";
import useFetch from "../hooks/UseFetch";

const Search = ({ apiPath }) => {
  const [searchParams] = useSearchParams();
  const queryTerm = searchParams.get("q");
  const { data: movies } = useFetch({ apiPath, queryTerm });
  useEffect(() => {
    document.title = `Search result for ${queryTerm}`;
  }, [queryTerm]);
  return (
    <main className="container">
      <h5>{movies.title}</h5>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3">
        {movies.map((movie) => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>
    </main>
  );
};

export default Search;

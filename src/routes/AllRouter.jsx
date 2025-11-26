import React from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "../pages/MovieList";
import MovieDetails from "../pages/MovieDetails";
import Search from "../pages/Search";
import PageNotFound from "../pages/PageNotFound";

const AllRouter = () => {
  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <MovieList title="Greatest Movies" apiPath="movie/now_playing" />
          }
        />
        <Route
          path="popular"
          element={<MovieList title="Popular Movies" apiPath="movie/popular" />}
        />
        <Route
          path="toprated"
          element={
            <MovieList title="Top Rated Movies" apiPath="movie/top_rated" />
          }
        />
        <Route
          path="upcoming"
          element={
            <MovieList title="Upcoming movies" apiPath="movie/upcoming" />
          }
        />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="search" element={<Search apiPath="search/movie" />} />
        <Route path="*" element={<PageNotFound />} title="PageNotFound" />
      </Routes>
    </div>
  );
};

export default AllRouter;

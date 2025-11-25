import { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

export default function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const fetchMovies = async (searchQuery, pageNum) => {
    if (!searchQuery) return;

    try {
      const res = await axios.get(
        `http://localhost:5000/api/search?title=${searchQuery}&page=${pageNum}`
      );

      if (res.data.Response === "True") {
        setMovies(res.data.Search);
        setTotalResults(parseInt(res.data.totalResults));
      } else {
        setMovies([]);
        setTotalResults(0);
      }
    } catch (error) {
      console.log("Error fetching movies:", error.message);
      setMovies([]);
    }
  };

  useEffect(() => {
    if (query) fetchMovies(query, page);
  }, [query, page]); // <-- FIXED

  return (
    <div className="container py-4">
      <SearchBar
        onSearch={(q) => {
          setQuery(q);
          setPage(1);
          fetchMovies(q, 1);
        }}
      />

      <div className="row mt-4">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div className="col-md-3 mb-4" key={movie.imdbID}>
              <MovieCard movie={movie} />
            </div>
          ))
        ) : (
          <h4 className="text-center mt-5 text-muted">
            Search movies to see results
          </h4>
        )}
      </div>

      {movies.length > 0 && (
        <Pagination
          currentPage={page}
          total={totalResults}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}

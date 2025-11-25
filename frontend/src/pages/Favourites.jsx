import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

export default function Favourites() {
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavs(stored);
  }, []);

  return (
    <div className="container py-4">
      <h3>Your Favourite Movies</h3>

      <div className="row mt-4">
        {favs.length > 0 ? (
          favs.map((movie) => (
            <div className="col-md-3 mb-4" key={movie.imdbID}>
              <MovieCard movie={movie} />
            </div>
          ))
        ) : (
          <h5 className="mt-5 text-muted">No favourites added yet.</h5>
        )}
      </div>
    </div>
  );
}

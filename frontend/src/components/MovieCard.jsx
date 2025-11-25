export default function MovieCard({ movie }) {
  const addToFav = () => {
    const existing = JSON.parse(localStorage.getItem("favourites")) || [];
    if (!existing.find((m) => m.imdbID === movie.imdbID)) {
      existing.push(movie);
      localStorage.setItem("favourites", JSON.stringify(existing));
      alert("Added to favourites!");
    } else {
      alert("Already in favourites");
    }
  };

  return (
    <div className="movie-card">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300"}
        alt={movie.Title}
        className="movie-poster"
      />

      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>

        <button className="fav-btn" onClick={addToFav}>
          ❤️ Add to Favourites
        </button>
      </div>
    </div>
  );
}

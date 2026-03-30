import MovieCard from "./MovieCard";

export default function MovieRow({ movies, preferences, emptyMessage = "No movies found." }) {
  if (!movies.length) {
    return (
      <p className="rounded-xl border border-dashed border-slate-700 bg-slate-900/40 p-6 text-sm text-slate-400">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-950/95 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-950/95 to-transparent" />
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavorite={preferences.isFavorite(movie.id)}
          isLiked={preferences.isLiked(movie.id)}
          onToggleFavorite={preferences.toggleFavorite}
          onToggleLike={preferences.toggleLike}
          onOpen={(selectedMovie) => preferences.trackInteraction("open", selectedMovie)}
        />
      ))}
      </div>
    </div>
  );
}

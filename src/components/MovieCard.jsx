import { Heart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { getImageUrl } from "../services/api";

export default function MovieCard({
  movie,
  isFavorite,
  isLiked,
  onToggleFavorite,
  onToggleLike,
  onOpen
}) {
  return (
    <article className="group min-w-[160px] snap-start animate-fade-up overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 shadow-lg transition hover:-translate-y-1 hover:border-slate-600 hover:shadow-glow sm:min-w-[190px]">
      <div className="relative">
        <Link to={`/movie/${movie.id}`} onClick={() => onOpen(movie)} className="block">
          <img
            src={getImageUrl(movie.poster_path)}
            alt={movie.title}
            className="h-60 w-full object-cover transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-70" />
        </Link>
        <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-2 py-1 text-[10px] font-medium text-slate-200">
          {(movie.popularity ?? 0).toFixed(0)} pop
        </span>
        <button
          type="button"
          onClick={() => onToggleFavorite(movie)}
          className={`absolute right-2 top-2 rounded-full p-2 transition ${
            isFavorite ? "bg-accent text-white" : "bg-black/60 text-slate-300 hover:bg-black/80"
          }`}
          aria-label="Toggle favorite"
        >
          <Heart className={`h-4 w-4 ${isFavorite ? "fill-white" : ""}`} />
        </button>
      </div>

      <div className="space-y-2 p-3">
        <Link
          to={`/movie/${movie.id}`}
          onClick={() => onOpen(movie)}
          className="line-clamp-1 font-semibold text-white transition hover:text-rose-200"
        >
          {movie.title}
        </Link>

        <div className="flex items-center justify-between text-xs text-slate-300">
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 text-amber-400" />
            {movie.vote_average?.toFixed(1) ?? "N/A"}
          </span>
          <span>{movie.release_date ? movie.release_date.slice(0, 4) : "Unknown"}</span>
        </div>

        <button
          type="button"
          onClick={() => onToggleLike(movie.id)}
          className={`w-full rounded-lg border px-2 py-1 text-xs transition ${
            isLiked
              ? "border-rose-400 bg-rose-500/20 text-rose-200"
              : "border-slate-700 text-slate-300 hover:border-slate-500"
          }`}
        >
          {isLiked ? "Liked" : "Like"}
        </button>
      </div>
    </article>
  );
}

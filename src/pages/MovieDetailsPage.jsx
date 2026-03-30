import { Calendar, Heart, Star, ThumbsUp } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import LoadingSkeleton from "../components/LoadingSkeleton";
import MovieRow from "../components/MovieRow";
import SectionTitle from "../components/SectionTitle";
import { getBackdropUrl, getMovieDetails, getPopularMovies, getPosterUrl } from "../services/api";
import { getRecommendedMovies } from "../utils/recommendation";

export default function MovieDetailsPage({ preferences }) {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [catalog, setCatalog] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDetails() {
      setLoading(true);
      try {
        const [movieData, popularData] = await Promise.all([getMovieDetails(id), getPopularMovies(1)]);
        setMovie(movieData);
        setCatalog(popularData.results ?? []);
        preferences.trackInteraction("click", { id: Number(id) });
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Failed to load movie details", error);
      } finally {
        setLoading(false);
      }
    }
    loadDetails();
  }, [id]);

  const recommended = useMemo(() => getRecommendedMovies(catalog, preferences, 12), [catalog, preferences]);

  if (loading) return <LoadingSkeleton cards={4} />;
  if (!movie) return <p className="text-slate-300">Movie details unavailable.</p>;

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
        <div
          className="relative h-64 w-full bg-cover bg-center sm:h-80"
          style={{ backgroundImage: `url(${getBackdropUrl(movie.backdrop_path)})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          <div className="absolute bottom-0 flex w-full items-end gap-4 p-5">
            <img
              src={getPosterUrl(movie.poster_path)}
              alt={movie.title}
              className="h-40 w-28 rounded-lg border border-slate-700 object-cover shadow-xl sm:h-52 sm:w-36"
            />
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-white sm:text-3xl">{movie.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-200">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-amber-400" />
                  {movie.vote_average?.toFixed(1)}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4 text-slate-300" />
                  {movie.release_date}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 p-5">
          <p className="text-sm leading-6 text-slate-300">{movie.overview || "Overview not available."}</p>

          <div className="flex flex-wrap gap-2">
            {(movie.genres ?? []).map((genre) => (
              <span key={genre.id} className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
                {genre.name}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => preferences.toggleFavorite(movie)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm transition ${
                preferences.isFavorite(movie.id)
                  ? "border-rose-500 bg-rose-500/20 text-rose-200"
                  : "border-slate-700 text-slate-200 hover:border-slate-500"
              }`}
            >
              <Heart className="h-4 w-4" />
              {preferences.isFavorite(movie.id) ? "Remove from Favorites" : "Add to Favorites"}
            </button>
            <button
              type="button"
              onClick={() => preferences.toggleLike(movie.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm transition ${
                preferences.isLiked(movie.id)
                  ? "border-emerald-500 bg-emerald-500/20 text-emerald-200"
                  : "border-slate-700 text-slate-200 hover:border-slate-500"
              }`}
            >
              <ThumbsUp className="h-4 w-4" />
              {preferences.isLiked(movie.id) ? "Liked" : "Like Movie"}
            </button>
            <Link
              to="/favorites"
              className="inline-flex items-center rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:border-slate-500"
            >
              View Favorites
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <SectionTitle
          title="More Recommended for You"
          subtitle="Similar picks re-ranked by your preference model."
          count={recommended.length}
        />
        <MovieRow movies={recommended} preferences={preferences} />
      </section>
    </div>
  );
}

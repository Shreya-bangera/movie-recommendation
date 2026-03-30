import { useEffect, useMemo, useState } from "react";
import Filters from "../components/Filters";
import GenreSelector from "../components/GenreSelector";
import LoadingSkeleton from "../components/LoadingSkeleton";
import MovieRow from "../components/MovieRow";
import SectionTitle from "../components/SectionTitle";
import { getGenres, getPopularMovies, getTrendingMovies } from "../services/api";
import { filterMovies, getRecommendedMovies } from "../utils/recommendation";

const INITIAL_FILTERS = {
  genreId: "",
  minRating: "",
  minPopularity: ""
};

function uniqueMovies(movies) {
  const seen = new Set();
  return movies.filter((movie) => {
    if (seen.has(movie.id)) return false;
    seen.add(movie.id);
    return true;
  });
}

export default function HomePage({ preferences }) {
  const [genres, setGenres] = useState([]);
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  useEffect(() => {
    async function loadHomeData() {
      setLoading(true);
      try {
        const [genreList, trendingData, popularData] = await Promise.all([
          getGenres(),
          getTrendingMovies(1),
          getPopularMovies(1)
        ]);
        setGenres(genreList);
        setTrending(trendingData.results ?? []);
        setPopular(popularData.results ?? []);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Failed to load movies", error);
      } finally {
        setLoading(false);
      }
    }

    loadHomeData();
  }, []);

  const filteredTrending = useMemo(() => filterMovies(trending, filters), [trending, filters]);
  const filteredPopular = useMemo(() => filterMovies(popular, filters), [popular, filters]);

  const recommended = useMemo(() => {
    const candidates = uniqueMovies([...filteredTrending, ...filteredPopular]);
    return getRecommendedMovies(candidates, preferences, 20);
  }, [filteredPopular, filteredTrending, preferences]);

  const onFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const likeCount = Object.values(preferences.interactions?.likes ?? {}).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <section className="animate-fade-up rounded-2xl border border-slate-800 bg-gradient-to-r from-rose-900/30 via-slate-900/80 to-blue-900/30 p-6">
        <p className="text-xs uppercase tracking-widest text-rose-300">ML-Powered Discovery</p>
        <h1 className="mt-2 text-2xl font-bold text-white sm:text-4xl">Find your next favorite movie</h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
          Personalized recommendations are generated using your selected genres, favorites, likes, and interactions.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-700/80 bg-black/20 p-3">
            <p className="text-xs text-slate-400">Favorite genres</p>
            <p className="text-lg font-semibold text-white">{preferences.favoriteGenres.length}</p>
          </div>
          <div className="rounded-xl border border-slate-700/80 bg-black/20 p-3">
            <p className="text-xs text-slate-400">Movies liked</p>
            <p className="text-lg font-semibold text-white">{likeCount}</p>
          </div>
          <div className="rounded-xl border border-slate-700/80 bg-black/20 p-3">
            <p className="text-xs text-slate-400">Favorites saved</p>
            <p className="text-lg font-semibold text-white">{preferences.favorites.length}</p>
          </div>
        </div>
      </section>

      <GenreSelector
        genres={genres}
        selectedGenres={preferences.favoriteGenres}
        onToggle={preferences.toggleGenrePreference}
      />

      <Filters genres={genres} filters={filters} onChange={onFilterChange} />

      <section className="space-y-3">
        <SectionTitle
          title="Recommended for You (ML)"
          subtitle="Ranked by weighted similarity scoring from your behavior."
          count={recommended.length}
        />
        {loading ? (
          <LoadingSkeleton />
        ) : (
          <MovieRow
            movies={recommended}
            preferences={preferences}
            emptyMessage="Interact with movies and pick genres to improve recommendations."
          />
        )}
      </section>

      <section className="space-y-3">
        <SectionTitle title="Trending" subtitle="What everyone is watching this week." count={filteredTrending.length} />
        {loading ? <LoadingSkeleton /> : <MovieRow movies={filteredTrending} preferences={preferences} />}
      </section>

      <section className="space-y-3">
        <SectionTitle title="Popular" subtitle="High momentum picks from TMDB." count={filteredPopular.length} />
        {loading ? <LoadingSkeleton /> : <MovieRow movies={filteredPopular} preferences={preferences} />}
      </section>
    </div>
  );
}

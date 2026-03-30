import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import Filters from "../components/Filters";
import LoadingSkeleton from "../components/LoadingSkeleton";
import MovieRow from "../components/MovieRow";
import SectionTitle from "../components/SectionTitle";
import { useDebounce } from "../hooks/useDebounce";
import { getGenres, searchMovies } from "../services/api";
import { filterMovies } from "../utils/recommendation";

const INITIAL_FILTERS = {
  genreId: "",
  minRating: "",
  minPopularity: ""
};

function useQueryParam() {
  const location = useLocation();
  return useMemo(() => new URLSearchParams(location.search), [location.search]);
}

export default function SearchPage({ preferences }) {
  const queryParams = useQueryParam();
  const [genres, setGenres] = useState([]);
  const [query, setQuery] = useState(queryParams.get("q") ?? "");
  const [results, setResults] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    setQuery(queryParams.get("q") ?? "");
  }, [queryParams]);

  useEffect(() => {
    getGenres()
      .then(setGenres)
      .catch((error) => {
        // eslint-disable-next-line no-console
        console.error("Failed to load genres", error);
      });
  }, []);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      setPage(1);
      return;
    }

    async function performSearch() {
      setLoading(true);
      try {
        const data = await searchMovies(debouncedQuery, 1);
        setResults(data.results ?? []);
        setTotalPages(data.total_pages ?? 1);
        setPage(1);
        preferences.trackInteraction("search", debouncedQuery.toLowerCase());
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Search failed", error);
      } finally {
        setLoading(false);
      }
    }

    performSearch();
  }, [debouncedQuery]);

  const loadMore = async () => {
    const nextPage = page + 1;
    if (nextPage > totalPages) return;
    setLoading(true);
    try {
      const data = await searchMovies(debouncedQuery, nextPage);
      setResults((prev) => [...prev, ...(data.results ?? [])]);
      setPage(nextPage);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Load more failed", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredResults = useMemo(() => filterMovies(results, filters), [results, filters]);

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-800 bg-gradient-to-r from-blue-900/20 to-slate-900/70 p-5">
        <h1 className="text-2xl font-bold text-white">Search Movies</h1>
        <p className="mt-1 text-sm text-slate-400">
          Fast debounced search with filters and behavioral learning from your queries.
        </p>
      </section>

      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Type a movie name..."
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none"
        />
      </div>

      <Filters genres={genres} filters={filters} onChange={(key, value) => setFilters((prev) => ({ ...prev, [key]: value }))} />

      <section className="space-y-3">
        <SectionTitle
          title={debouncedQuery ? `Results for "${debouncedQuery}"` : "Search Results"}
          subtitle="Scroll sideways to explore matching titles."
          count={filteredResults.length}
        />
        {loading && !filteredResults.length ? (
          <LoadingSkeleton cards={5} />
        ) : (
          <MovieRow movies={filteredResults} preferences={preferences} emptyMessage="No matching movies found." />
        )}
      </section>

      {debouncedQuery && page < totalPages && (
        <button
          type="button"
          onClick={loadMore}
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-500"
        >
          {loading ? "Loading..." : "Load More"}
        </button>
      )}
    </div>
  );
}

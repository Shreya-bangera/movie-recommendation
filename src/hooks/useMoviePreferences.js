import { useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";

const INITIAL_INTERACTIONS = {
  clicks: {},
  likes: {},
  searches: {},
  openedAt: {}
};

export function useMoviePreferences() {
  const [favorites, setFavorites] = useLocalStorage("movie_favorites", []);
  const [favoriteGenres, setFavoriteGenres] = useLocalStorage("movie_favorite_genres", []);
  const [interactions, setInteractions] = useLocalStorage("movie_interactions", INITIAL_INTERACTIONS);

  const favoriteIds = useMemo(() => new Set(favorites.map((movie) => movie.id)), [favorites]);

  const isFavorite = (movieId) => favoriteIds.has(movieId);

  const isLiked = (movieId) => Boolean(interactions.likes?.[movieId]);

  const toggleFavorite = (movie) => {
    setFavorites((prev) => {
      if (prev.some((item) => item.id === movie.id)) {
        return prev.filter((item) => item.id !== movie.id);
      }
      return [movie, ...prev].slice(0, 100);
    });
  };

  const toggleGenrePreference = (genreId) => {
    setFavoriteGenres((prev) =>
      prev.includes(genreId) ? prev.filter((id) => id !== genreId) : [...prev, genreId]
    );
  };

  const trackInteraction = (type, value) => {
    setInteractions((prev) => {
      const next = { ...prev };
      if (type === "search") {
        next.searches = { ...prev.searches, [value]: (prev.searches?.[value] ?? 0) + 1 };
      }

      if (type === "click" || type === "open") {
        const id = value.id;
        next.clicks = { ...prev.clicks, [id]: (prev.clicks?.[id] ?? 0) + 1 };
        next.openedAt = { ...prev.openedAt, [id]: Date.now() };
      }
      return next;
    });
  };

  const toggleLike = (movieId) => {
    setInteractions((prev) => {
      const likes = { ...(prev.likes ?? {}) };
      likes[movieId] = likes[movieId] ? 0 : 1;
      return { ...prev, likes };
    });
  };

  return {
    favorites,
    favoriteGenres,
    interactions,
    isFavorite,
    isLiked,
    toggleFavorite,
    toggleGenrePreference,
    trackInteraction,
    toggleLike
  };
}

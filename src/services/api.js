import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

if (!API_KEY) {
  // eslint-disable-next-line no-console
  console.warn("Missing VITE_TMDB_API_KEY. Add it in .env to fetch movie data.");
}

const client = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: "en-US"
  }
});

export const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
export const BACKDROP_BASE = "https://image.tmdb.org/t/p/w1280";

export function getImageUrl(path) {
  return path ? `${IMAGE_BASE}${path}` : "https://via.placeholder.com/500x750?text=No+Poster";
}

export const getPosterUrl = getImageUrl;

export function getBackdropUrl(path) {
  return path
    ? `${BACKDROP_BASE}${path}`
    : "https://via.placeholder.com/1280x720?text=No+Backdrop";
}

export async function getTrendingMovies(page = 1) {
  const { data } = await client.get("/trending/movie/week", { params: { page } });
  return data;
}

export async function getPopularMovies(page = 1) {
  const { data } = await client.get("/movie/popular", { params: { page } });
  return data;
}

export async function searchMovies(query, page = 1) {
  const { data } = await client.get("/search/movie", { params: { query, page, include_adult: false } });
  return data;
}

export async function getMovieDetails(movieId) {
  const { data } = await client.get(`/movie/${movieId}`);
  return data;
}

export async function getGenres() {
  const { data } = await client.get("/genre/movie/list");
  return data.genres;
}

export async function discoverMovies(filters = {}, page = 1) {
  const params = {
    page,
    sort_by: "popularity.desc"
  };

  if (filters.genreId) params.with_genres = filters.genreId;
  if (filters.minRating) params["vote_average.gte"] = filters.minRating;
  if (filters.minPopularity) params["vote_count.gte"] = filters.minPopularity;

  const { data } = await client.get("/discover/movie", { params });
  return data;
}

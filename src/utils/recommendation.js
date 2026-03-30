function normalize(value, max = 100) {
  if (!value) return 0;
  return Math.min(value / max, 1);
}

function getGenreIds(movie) {
  if (Array.isArray(movie.genre_ids)) return movie.genre_ids;
  if (Array.isArray(movie.genres)) return movie.genres.map((genre) => genre.id);
  return [];
}

export function cosineSimilarity(vecA, vecB) {
  let dot = 0;
  let aMag = 0;
  let bMag = 0;

  for (let i = 0; i < vecA.length; i += 1) {
    dot += vecA[i] * vecB[i];
    aMag += vecA[i] ** 2;
    bMag += vecB[i] ** 2;
  }

  if (!aMag || !bMag) return 0;
  return dot / (Math.sqrt(aMag) * Math.sqrt(bMag));
}

export function buildUserProfile(preferences) {
  const genreWeights = {};
  const favoriteGenres = preferences.favoriteGenres ?? [];
  const favorites = preferences.favorites ?? [];
  const interactions = preferences.interactions ?? {};

  favoriteGenres.forEach((genreId) => {
    genreWeights[genreId] = (genreWeights[genreId] ?? 0) + 2.5;
  });

  favorites.forEach((movie) => {
    getGenreIds(movie).forEach((genreId) => {
      genreWeights[genreId] = (genreWeights[genreId] ?? 0) + 1.5;
    });
  });

  const clickMap = interactions.clicks ?? {};
  const likeMap = interactions.likes ?? {};

  const likedMovieIds = Object.entries(likeMap)
    .filter(([, value]) => value)
    .map(([id]) => Number(id));

  return {
    genreWeights,
    clickMap,
    likedMovieIds
  };
}

export function scoreMovie(movie, profile) {
  const genres = getGenreIds(movie);
  const genreScoreRaw = genres.reduce((sum, genreId) => sum + (profile.genreWeights[genreId] ?? 0), 0);
  const genreScore = normalize(genreScoreRaw, 12);
  const ratingScore = normalize((movie.vote_average ?? 0) * 10, 100);
  const popularityScore = normalize(movie.popularity ?? 0, 350);
  const engagementScore = normalize(profile.clickMap?.[movie.id] ?? 0, 8);
  const likeBoost = profile.likedMovieIds.includes(movie.id) ? 1 : 0;

  const movieVector = [genreScore, ratingScore, popularityScore, engagementScore + likeBoost];
  const idealVector = [1, 0.8, 0.6, 1];
  const cosine = cosineSimilarity(movieVector, idealVector);

  return (
    genreScore * 0.45 +
    ratingScore * 0.2 +
    popularityScore * 0.15 +
    engagementScore * 0.1 +
    likeBoost * 0.05 +
    cosine * 0.05
  );
}

export function getRecommendedMovies(movies, preferences, limit = 20) {
  const profile = buildUserProfile(preferences);

  return [...movies]
    .map((movie) => ({
      ...movie,
      recommendationScore: scoreMovie(movie, profile)
    }))
    .sort((a, b) => b.recommendationScore - a.recommendationScore)
    .slice(0, limit);
}

export function filterMovies(movies, filters) {
  return movies.filter((movie) => {
    const genres = getGenreIds(movie);
    const genreMatch = !filters.genreId || genres.includes(Number(filters.genreId));
    const ratingMatch = !filters.minRating || (movie.vote_average ?? 0) >= Number(filters.minRating);
    const popularityMatch =
      !filters.minPopularity || (movie.vote_count ?? 0) >= Number(filters.minPopularity);
    return genreMatch && ratingMatch && popularityMatch;
  });
}

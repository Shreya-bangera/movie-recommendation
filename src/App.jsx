import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import FavoritesPage from "./pages/FavoritesPage";
import HomePage from "./pages/HomePage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import SearchPage from "./pages/SearchPage";
import { useMoviePreferences } from "./hooks/useMoviePreferences";

export default function App() {
  const preferences = useMoviePreferences();

  return (
    <div className="min-h-screen bg-gradient-to-b from-night via-ink to-slate-950 text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<HomePage preferences={preferences} />} />
          <Route path="/search" element={<SearchPage preferences={preferences} />} />
          <Route path="/movie/:id" element={<MovieDetailsPage preferences={preferences} />} />
          <Route path="/favorites" element={<FavoritesPage preferences={preferences} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-800/80 px-4 py-5 text-center text-xs text-slate-400">
        Data provided by TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.
      </footer>
    </div>
  );
}

import { Film, Heart, Search } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const onSubmit = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-semibold tracking-wide text-white">
            <Film className="h-6 w-6 text-accent" />
            <span>MovieMind</span>
          </Link>

          <form onSubmit={onSubmit} className="hidden flex-1 items-center justify-center md:flex">
            <div className="flex w-full max-w-xl items-center rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 shadow-glow">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search movies..."
                className="ml-3 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />
            </div>
          </form>

          <nav className="flex items-center gap-2 text-sm">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 ${isActive ? "bg-white/10 text-white" : "text-slate-400"}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `flex items-center gap-1 rounded-full px-3 py-1.5 ${
                  isActive ? "bg-white/10 text-white" : "text-slate-400"
                }`
              }
            >
              <Heart className="h-4 w-4" />
              Favorites
            </NavLink>
          </nav>
        </div>

        <form onSubmit={onSubmit} className="mt-3 md:hidden">
          <div className="flex items-center rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search movies..."
              className="ml-3 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            />
          </div>
        </form>
      </div>
    </header>
  );
}

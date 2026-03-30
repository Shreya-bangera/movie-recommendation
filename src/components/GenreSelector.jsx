export default function GenreSelector({ genres, selectedGenres, onToggle }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Favorite Genres</h3>
      <p className="mt-1 text-xs text-slate-400">
        Pick genres you love to improve your recommendation model.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {genres.map((genre) => {
          const active = selectedGenres.includes(genre.id);
          return (
            <button
              key={genre.id}
              type="button"
              onClick={() => onToggle(genre.id)}
              className={`rounded-full px-3 py-1.5 text-xs transition ${
                active
                  ? "bg-accent text-white"
                  : "border border-slate-700 bg-slate-950/80 text-slate-300 hover:border-slate-500"
              }`}
            >
              {genre.name}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default function Filters({ genres, filters, onChange, title = "Filters" }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-300">{title}</h3>
      <div className="grid gap-3 md:grid-cols-3">
        <select
          value={filters.genreId}
          onChange={(event) => onChange("genreId", event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none"
        >
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>

        <select
          value={filters.minRating}
          onChange={(event) => onChange("minRating", event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none"
        >
          <option value="">Any Rating</option>
          <option value="6">6+</option>
          <option value="7">7+</option>
          <option value="8">8+</option>
          <option value="9">9+</option>
        </select>

        <select
          value={filters.minPopularity}
          onChange={(event) => onChange("minPopularity", event.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none"
        >
          <option value="">Any Popularity</option>
          <option value="100">100+ votes</option>
          <option value="400">400+ votes</option>
          <option value="1000">1000+ votes</option>
          <option value="3000">3000+ votes</option>
        </select>
      </div>
    </section>
  );
}

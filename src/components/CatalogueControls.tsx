import type { Genre } from "@/data/books";

export type SortOption = "title" | "author" | "year-asc" | "year-desc";

interface CatalogueControlsProps {
  query: string;
  onQueryChange: (value: string) => void;
  genres: Genre[];
  activeGenre: Genre | "All";
  onGenreChange: (genre: Genre | "All") => void;
  sort: SortOption;
  onSortChange: (sort: SortOption) => void;
  resultCount: number;
}

export default function CatalogueControls({
  query,
  onQueryChange,
  genres,
  activeGenre,
  onGenreChange,
  sort,
  onSortChange,
  resultCount,
}: CatalogueControlsProps) {
  const genreOptions: (Genre | "All")[] = ["All", ...genres];

  return (
    <div className="rounded-xl border border-line bg-white p-4 shadow-[var(--shadow-card)] sm:p-6">
      <form
        role="search"
        className="grid gap-4 md:grid-cols-[1fr_auto]"
        onSubmit={(event) => event.preventDefault()}
      >
        <div>
          <label htmlFor="search" className="block text-sm font-semibold text-ink">
            Search by title or author
          </label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="e.g. Wells or Dracula"
            className="mt-1 w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="sort" className="block text-sm font-semibold text-ink">
            Sort by
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(event) => onSortChange(event.target.value as SortOption)}
            className="mt-1 w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-ink focus:border-accent focus:outline-none md:w-52"
          >
            <option value="title">Title (A–Z)</option>
            <option value="author">Author (A–Z)</option>
            <option value="year-asc">Year (oldest first)</option>
            <option value="year-desc">Year (newest first)</option>
          </select>
        </div>
      </form>

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold text-ink">Genre</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {genreOptions.map((genre) => {
            const isActive = genre === activeGenre;
            return (
              <button
                key={genre}
                type="button"
                aria-pressed={isActive}
                onClick={() => onGenreChange(genre)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-accent bg-accent text-white"
                    : "border-line bg-paper text-ink hover:border-accent hover:text-accent"
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>
      </fieldset>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        Showing <strong className="text-ink">{resultCount}</strong>{" "}
        {resultCount === 1 ? "book" : "books"}
      </p>
    </div>
  );
}

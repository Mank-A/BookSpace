import type { Genre } from "@/data/books";

interface GenreCardProps {
  genre: Genre;
  icon: string;
  count: number;
  onSelect: (genre: Genre) => void;
}

export default function GenreCard({ genre, icon, count, onSelect }: GenreCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(genre)}
      className="flex w-full items-center gap-4 rounded-[var(--radius-card)] border border-line bg-white p-4 text-left shadow-[var(--shadow-card)] transition-colors hover:border-accent"
    >
      <span
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-paper text-2xl"
      >
        {icon}
      </span>
      <span>
        <span className="block font-serif text-lg font-bold text-ink">{genre}</span>
        <span className="text-sm text-muted">
          {count} {count === 1 ? "book" : "books"}
        </span>
      </span>
    </button>
  );
}

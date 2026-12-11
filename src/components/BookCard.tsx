import Image from "next/image";
import type { Book } from "@/data/books";

interface BookCardProps {
  book: Book;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenDetails: (book: Book) => void;
}

export default function BookCard({
  book,
  isSaved,
  onToggleSave,
  onOpenDetails,
}: BookCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-card)] transition-transform hover:-translate-y-1">
      <div className="relative aspect-[2/3] overflow-hidden bg-line">
        <Image
          src={book.cover}
          alt={`Cover of ${book.title} by ${book.author}`}
          fill
          sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <span className="self-start rounded-full bg-paper px-3 py-1 text-xs font-semibold text-accent">
          {book.genre}
        </span>
        <h3 className="mt-2 text-lg font-bold text-ink">{book.title}</h3>
        <p className="mt-1 text-sm text-muted">
          {book.author} · {book.year}
        </p>
        <p className="mt-3 flex-1 text-sm text-ink/80">{book.summary}</p>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => onOpenDetails(book)}
            className="flex-1 rounded-lg border border-line px-3 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Details
          </button>
          <button
            type="button"
            onClick={() => onToggleSave(book.id)}
            aria-pressed={isSaved}
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              isSaved
                ? "bg-ink text-white hover:bg-ink/85"
                : "bg-accent text-white hover:bg-accent-dark"
            }`}
          >
            {isSaved ? "✓ Saved" : "+ Read later"}
          </button>
        </div>
      </div>
    </article>
  );
}

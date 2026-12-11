import Image from "next/image";
import type { Book } from "@/data/books";
import SectionTitle from "./SectionTitle";

interface ReadingListProps {
  books: Book[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export default function ReadingList({ books, onRemove, onClear }: ReadingListProps) {
  return (
    <section
      id="reading-list"
      aria-labelledby="reading-list-title"
      className="bg-white px-4 py-16 sm:px-6"
    >
      <SectionTitle
        id="reading-list-title"
        eyebrow="Your shelf"
        title="Reading list"
        description="Books you saved with “Read later” appear here."
      />

      <div className="mx-auto mt-10 max-w-3xl">
        {books.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-line p-10 text-center">
            <p className="text-4xl" aria-hidden="true">
              📖
            </p>
            <p className="mt-3 font-semibold text-ink">Your reading list is empty</p>
            <p className="mt-1 text-sm text-muted">
              Open the catalogue and press “Read later” on any book.
            </p>
            <a
              href="#catalogue"
              className="mt-5 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
            >
              Go to catalogue
            </a>
          </div>
        ) : (
          <>
            <ol className="divide-y divide-line rounded-xl border border-line">
              {books.map((book, index) => (
                <li key={book.id} className="flex items-center gap-4 p-3 sm:p-4">
                  <span className="w-6 text-right font-serif text-lg text-muted">
                    {index + 1}.
                  </span>
                  <Image
                    src={book.cover}
                    alt=""
                    width={400}
                    height={600}
                    sizes="48px"
                    className="w-12 rounded shadow"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">{book.title}</p>
                    <p className="truncate text-sm text-muted">{book.author}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(book.id)}
                    className="rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:border-accent hover:text-accent"
                    aria-label={`Remove ${book.title} from reading list`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={onClear}
                className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                Clear reading list
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

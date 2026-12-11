import Image from "next/image";
import type { Book } from "@/data/books";

interface HeroProps {
  books: Book[];
  totalBooks: number;
}

export default function Hero({ books, totalBooks }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="border-b border-line bg-gradient-to-b from-white to-paper px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Digital recommendation library
          </p>
          <h1
            id="hero-title"
            className="mt-4 text-4xl font-bold text-ink sm:text-5xl"
          >
            Find your next classic and keep it on your reading list
          </h1>
          <p className="mt-6 text-lg text-muted readable">
            BookSpace collects {totalBooks} timeless books from Austen to Abai.
            Search by title or author, filter by genre, read a short annotation
            and save the books you want to read later.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#catalogue"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Browse the catalogue
            </a>
            <a
              href="#recommendations"
              className="inline-flex items-center justify-center rounded-lg border border-accent bg-white px-6 py-3 text-sm font-semibold text-accent transition-colors hover:bg-paper"
            >
              Editor&apos;s picks
            </a>
          </div>
        </div>

        <div className="flex items-end justify-center gap-3 sm:gap-5">
          {books.map((book, index) => (
            <div
              key={book.id}
              className={`w-1/3 max-w-44 overflow-hidden rounded-md shadow-xl ${
                index === 1 ? "-translate-y-6" : ""
              }`}
            >
              <Image
                src={book.cover}
                alt={`Cover of ${book.title} by ${book.author}`}
                width={400}
                height={600}
                sizes="(min-width: 1024px) 176px, 30vw"
                priority
                className="h-auto w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

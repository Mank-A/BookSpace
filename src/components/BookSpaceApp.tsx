"use client";

import { useCallback, useMemo, useState } from "react";
import { books, genres, type Book, type Genre } from "@/data/books";
import { faqItems, siteConfig } from "@/data/site";
import Header from "./Header";
import Hero from "./Hero";
import SectionTitle from "./SectionTitle";
import GenreCard from "./GenreCard";
import CatalogueControls, { type SortOption } from "./CatalogueControls";
import BookCard from "./BookCard";
import BookModal from "./BookModal";
import ReadingList from "./ReadingList";
import Footer from "./Footer";

const genreIcons: Record<Genre, string> = {
  Classic: "🏛️",
  Mystery: "🔍",
  "Science Fiction": "🚀",
  Adventure: "🧭",
  Gothic: "🕯️",
  Philosophy: "💭",
};

function sortBooks(list: Book[], sort: SortOption): Book[] {
  const sorted = [...list];
  switch (sort) {
    case "author":
      return sorted.sort((a, b) => a.author.localeCompare(b.author));
    case "year-asc":
      return sorted.sort((a, b) => a.year - b.year);
    case "year-desc":
      return sorted.sort((a, b) => b.year - a.year);
    default:
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
  }
}

export default function BookSpaceApp() {
  const [query, setQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState<Genre | "All">("All");
  const [sort, setSort] = useState<SortOption>("title");
  const [readingIds, setReadingIds] = useState<string[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const visibleBooks = useMemo(() => {
    const text = query.trim().toLowerCase();
    const filtered = books.filter((book) => {
      const matchesGenre = activeGenre === "All" || book.genre === activeGenre;
      const matchesText =
        text === "" ||
        book.title.toLowerCase().includes(text) ||
        book.author.toLowerCase().includes(text);
      return matchesGenre && matchesText;
    });
    return sortBooks(filtered, sort);
  }, [query, activeGenre, sort]);

  const readingBooks = readingIds
    .map((id) => books.find((book) => book.id === id))
    .filter((book): book is Book => book !== undefined);

  const featuredBooks = books.filter((book) => book.featured);

  const toggleReading = (id: string) => {
    setReadingIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const resetFilters = () => {
    setQuery("");
    setActiveGenre("All");
    setSort("title");
  };

  const selectGenre = (genre: Genre) => {
    setActiveGenre(genre);
    document.getElementById("catalogue")?.scrollIntoView();
  };

  const closeModal = useCallback(() => setSelectedBook(null), []);

  return (
    <>
      <a
        href="#catalogue"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to catalogue
      </a>
      <Header readingCount={readingIds.length} />

      <main id="top">
        <Hero books={featuredBooks} totalBooks={books.length} />

        <section aria-labelledby="genres-title" className="px-4 py-16 sm:px-6">
          <SectionTitle
            id="genres-title"
            eyebrow="Genres"
            title="Start with a mood"
            description="Choose a genre to open the catalogue already filtered."
          />
          <ul className="mx-auto mt-10 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {genres.map((genre) => (
              <li key={genre}>
                <GenreCard
                  genre={genre}
                  icon={genreIcons[genre]}
                  count={books.filter((book) => book.genre === genre).length}
                  onSelect={selectGenre}
                />
              </li>
            ))}
          </ul>
        </section>

        <section
          id="catalogue"
          aria-labelledby="catalogue-title"
          className="border-t border-line px-4 py-16 sm:px-6"
        >
          <SectionTitle
            id="catalogue-title"
            eyebrow="Catalogue"
            title="All books"
            description="Search, filter and sort the collection. Press “Details” to read the annotation."
          />

          <div className="mx-auto mt-10 max-w-6xl">
            <CatalogueControls
              query={query}
              onQueryChange={setQuery}
              genres={genres}
              activeGenre={activeGenre}
              onGenreChange={setActiveGenre}
              sort={sort}
              onSortChange={setSort}
              resultCount={visibleBooks.length}
            />

            {visibleBooks.length > 0 ? (
              <ul className="mt-8 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
                {visibleBooks.map((book) => (
                  <li key={book.id}>
                    <BookCard
                      book={book}
                      isSaved={readingIds.includes(book.id)}
                      onToggleSave={toggleReading}
                      onOpenDetails={setSelectedBook}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-8 rounded-xl border-2 border-dashed border-line bg-white p-10 text-center">
                <p className="text-4xl" aria-hidden="true">
                  🔎
                </p>
                <p className="mt-3 font-semibold text-ink">No books match your search</p>
                <p className="mt-1 text-sm text-muted">
                  Try another word or choose a different genre.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>

        <ReadingList
          books={readingBooks}
          onRemove={toggleReading}
          onClear={() => setReadingIds([])}
        />

        <section
          id="recommendations"
          aria-labelledby="recommendations-title"
          className="px-4 py-16 sm:px-6"
        >
          <SectionTitle
            id="recommendations-title"
            eyebrow="Editor's picks"
            title="Recommended for a first visit"
            description="Three very different books that show the range of the collection."
          />
          <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-3">
            {featuredBooks.map((book) => (
              <article
                key={book.id}
                className="flex flex-col rounded-[var(--radius-card)] border-l-4 border-gold bg-white p-6 shadow-[var(--shadow-card)]"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                  {book.genre}
                </p>
                <h3 className="mt-2 text-xl font-bold">{book.title}</h3>
                <p className="text-sm text-muted">{book.author}</p>
                <p className="mt-3 flex-1 text-sm text-ink/80">{book.annotation}</p>
                <button
                  type="button"
                  onClick={() => setSelectedBook(book)}
                  className="mt-4 self-start text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Open details →
                </button>
              </article>
            ))}
          </div>
        </section>

        <section
          id="faq"
          aria-labelledby="faq-title"
          className="border-t border-line bg-white px-4 py-16 sm:px-6"
        >
          <SectionTitle id="faq-title" eyebrow="Questions" title="Frequently asked questions" />
          <div className="mx-auto mt-10 max-w-2xl space-y-3">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-line bg-paper p-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-ink">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="ml-4 text-accent transition-transform group-open:rotate-180"
                  >
                    ⌄
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Footer githubUrl={siteConfig.githubUrl} />

      {selectedBook && (
        <BookModal
          book={selectedBook}
          isSaved={readingIds.includes(selectedBook.id)}
          onToggleSave={toggleReading}
          onClose={closeModal}
        />
      )}
    </>
  );
}

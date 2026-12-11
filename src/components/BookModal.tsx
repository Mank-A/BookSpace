"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Book } from "@/data/books";

interface BookModalProps {
  book: Book;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export default function BookModal({
  book,
  isSaved,
  onToggleSave,
  onClose,
}: BookModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            {book.genre}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-lg hover:border-accent hover:text-accent"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <div className="mt-2 grid gap-6 sm:grid-cols-[160px_1fr]">
          <Image
            src={book.cover}
            alt={`Cover of ${book.title} by ${book.author}`}
            width={400}
            height={600}
            sizes="160px"
            className="mx-auto w-32 rounded-md shadow-lg sm:w-full"
          />
          <div>
            <h2 id="modal-title" className="text-2xl font-bold text-ink">
              {book.title}
            </h2>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
              <dt className="font-semibold text-muted">Author</dt>
              <dd>{book.author}</dd>
              <dt className="font-semibold text-muted">First published</dt>
              <dd>{book.year}</dd>
              <dt className="font-semibold text-muted">Genre</dt>
              <dd>{book.genre}</dd>
            </dl>
            <p className="mt-4 text-ink/90 readable">{book.annotation}</p>
            <button
              type="button"
              onClick={() => onToggleSave(book.id)}
              aria-pressed={isSaved}
              className={`mt-6 w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-colors sm:w-auto ${
                isSaved ? "bg-ink hover:bg-ink/85" : "bg-accent hover:bg-accent-dark"
              }`}
            >
              {isSaved ? "Remove from reading list" : "Add to reading list"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

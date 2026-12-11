# BookSpace — Digital Recommendation Library

Final project for the course **Introduction to Web Design** (Topic 6 of the project list: Digital Recommendation Library).

- **Live site (Vercel):** https://bookspacer.vercel.app
- **Repository (GitHub):** https://github.com/Mank-A/BookSpace

## Purpose

BookSpace helps a reader choose a classic book. The user can search the catalogue by title or author, filter it by genre, sort it, read a short annotation and keep a personal reading list. The project is frontend-only: there is no backend, database or user accounts, and the data is stored in a typed TypeScript array.

## Features

- Search by title or author with a live result counter
- Genre filter (chips and genre cards) and sorting by title, author or year
- Empty search state with a "Reset filters" button
- Book details in an accessible modal dialog (closes with Esc, button or backdrop click)
- Reading list: add / remove books, counter in the header, empty state and "Clear" action
- Editor's picks (recommendations) and an FAQ accordion
- Mobile navigation menu, mobile-first layout tested at 360, 768 and 1280 px
- Keyboard accessible controls with visible focus states, labels connected to inputs, alt text for every cover

## Technologies

- Next.js 16 (App Router)
- React 19 with TypeScript
- Tailwind CSS 4 plus CSS custom properties in `globals.css`
- next/image for responsive images
- Deployed on Vercel

## Project structure

```
src/
  app/
    layout.tsx        root layout and metadata
    page.tsx          home page
    globals.css       design tokens, base rules, pseudo-classes
  components/
    BookSpaceApp.tsx  page sections and React state
    Header.tsx        navigation, mobile menu, reading-list counter
    Hero.tsx
    SectionTitle.tsx
    GenreCard.tsx
    CatalogueControls.tsx  search, sort, genre filter
    BookCard.tsx
    BookModal.tsx
    ReadingList.tsx
    Footer.tsx
  data/
    books.ts          typed book data (13 books)
    site.ts           links and FAQ
public/covers/        original cover illustrations
```

## Local installation

Requirements: Node.js 20 or newer.

```bash
git clone https://github.com/Mank-A/BookSpace.git
cd BookSpace
npm install
npm run dev
```

Open http://localhost:3000 in the browser. To check the production build run `npm run build`.

## Author

Sergey Korol, group ISM(US)-25-2-1, Manash Kozybayev North Kazakhstan University, 2026.

interface FooterProps {
  githubUrl: string;
}

export default function Footer({ githubUrl }: FooterProps) {
  return (
    <footer className="bg-ink px-4 py-10 text-white/80 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-serif text-lg font-bold text-white">
            Book<span className="text-gold">Space</span>
          </p>
          <p className="mt-1">
            Final project, Introduction to Web Design, 2026. Sergey Korol.
          </p>
        </div>
        <nav aria-label="Footer links">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a href="#catalogue" className="hover:text-white hover:underline">
                Catalogue
              </a>
            </li>
            <li>
              <a href="#reading-list" className="hover:text-white hover:underline">
                Reading list
              </a>
            </li>
            <li>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white hover:underline"
              >
                Source code on GitHub
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

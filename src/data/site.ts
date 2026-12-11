export const siteConfig = {
  githubUrl: "https://github.com/USERNAME/bookspace",
  vercelUrl: "https://bookspace.vercel.app",
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Can I read the books on this website?",
    answer:
      "No. BookSpace is a recommendation catalogue: it helps you choose a book and remember it. All listed titles are classics that are easy to find in libraries.",
  },
  {
    question: "Is my reading list saved on a server?",
    answer:
      "No. The list is stored in React state for the current visit, because the project is frontend-only and has no backend or accounts.",
  },
  {
    question: "Where do the covers come from?",
    answer:
      "The covers are the published book covers. They are used for illustration in this student project and belong to their publishers and artists.",
  },
];

export type Genre =
  | "Classic"
  | "Mystery"
  | "Science Fiction"
  | "Adventure"
  | "Gothic"
  | "Philosophy";

export interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
  genre: Genre;
  cover: string;
  summary: string;
  annotation: string;
  featured?: boolean;
}

export const genres: Genre[] = [
  "Classic",
  "Mystery",
  "Science Fiction",
  "Adventure",
  "Gothic",
  "Philosophy",
];

export const books: Book[] = [
  {
    id: "pride-and-prejudice",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    year: 1813,
    genre: "Classic",
    cover: "/covers/pride-and-prejudice.png",
    summary: "A witty novel about first impressions, family pressure and marriage.",
    annotation:
      "Elizabeth Bennet and Mr Darcy misjudge each other from their first meeting. Austen turns their slow change of mind into a sharp comedy about class, money and the courage to admit a mistake.",
    featured: true,
  },
  {
    id: "crime-and-punishment",
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    year: 1866,
    genre: "Classic",
    cover: "/covers/crime-and-punishment.png",
    summary: "A former student in St Petersburg struggles with guilt after a crime.",
    annotation:
      "Raskolnikov believes that an extraordinary person may break moral rules. The novel follows what this idea does to his mind, his family and his friends, and asks whether conscience can be argued away.",
  },
  {
    id: "anna-karenina",
    title: "Anna Karenina",
    author: "Leo Tolstoy",
    year: 1878,
    genre: "Classic",
    cover: "/covers/anna-karenina.png",
    summary: "Two parallel stories of love, family and society in imperial Russia.",
    annotation:
      "Anna's passionate affair and Levin's search for a meaningful life on his estate run side by side. Tolstoy contrasts city and country, appearance and honesty, in one of the great family novels.",
  },
  {
    id: "jane-eyre",
    title: "Jane Eyre",
    author: "Charlotte Brontë",
    year: 1847,
    genre: "Gothic",
    cover: "/covers/jane-eyre.png",
    summary: "An orphan governess finds independence and a dark secret at Thornfield Hall.",
    annotation:
      "Told in Jane's own strong voice, the story moves from a harsh childhood to a mysterious country house. It combines romance, gothic suspense and a clear demand for personal dignity.",
  },
  {
    id: "frankenstein",
    title: "Frankenstein",
    author: "Mary Shelley",
    year: 1818,
    genre: "Gothic",
    cover: "/covers/frankenstein.png",
    summary: "A young scientist creates life and then abandons his creation.",
    annotation:
      "Victor Frankenstein's experiment succeeds, but he cannot accept the being he has made. Often called the first science fiction novel, it is also a story about responsibility and loneliness.",
    featured: true,
  },
  {
    id: "dracula",
    title: "Dracula",
    author: "Bram Stoker",
    year: 1897,
    genre: "Gothic",
    cover: "/covers/dracula.png",
    summary: "Letters and diaries reveal an ancient count's journey to England.",
    annotation:
      "The novel is built from journals, letters and newspaper clippings, so readers piece the danger together with the characters. It defined the modern vampire story.",
  },
  {
    id: "sherlock-holmes",
    title: "The Adventures of Sherlock Holmes",
    author: "Arthur Conan Doyle",
    year: 1892,
    genre: "Mystery",
    cover: "/covers/sherlock-holmes.png",
    summary: "Twelve short cases solved by the famous consulting detective.",
    annotation:
      "Narrated by Dr Watson, these stories show Holmes reading small details that everyone else ignores. Each case is short, which makes the collection a good first step into detective fiction.",
  },
  {
    id: "hound-of-the-baskervilles",
    title: "The Hound of the Baskervilles",
    author: "Arthur Conan Doyle",
    year: 1902,
    genre: "Mystery",
    cover: "/covers/hound-of-the-baskervilles.png",
    summary: "A family legend about a monstrous hound haunts the moors of Devon.",
    annotation:
      "Holmes and Watson investigate a death that seems to confirm an old curse. Foggy moorland, an isolated manor and a rational solution make it the most atmospheric Holmes novel.",
  },
  {
    id: "time-machine",
    title: "The Time Machine",
    author: "H. G. Wells",
    year: 1895,
    genre: "Science Fiction",
    cover: "/covers/time-machine.png",
    summary: "An inventor travels hundreds of thousands of years into the future.",
    annotation:
      "The Time Traveller discovers a world divided between the gentle Eloi and the underground Morlocks. Wells uses the journey to comment on social class and the direction of progress.",
  },
  {
    id: "war-of-the-worlds",
    title: "The War of the Worlds",
    author: "H. G. Wells",
    year: 1898,
    genre: "Science Fiction",
    cover: "/covers/war-of-the-worlds.png",
    summary: "Martian machines land in England and change everything in days.",
    annotation:
      "A narrator describes the invasion from the ground, as ordinary towns collapse in panic. The book introduced many ideas that later alien-invasion stories still use.",
  },
  {
    id: "treasure-island",
    title: "Treasure Island",
    author: "Robert Louis Stevenson",
    year: 1883,
    genre: "Adventure",
    cover: "/covers/treasure-island.png",
    summary: "A boy, a treasure map and a ship full of pirates.",
    annotation:
      "Young Jim Hawkins sails in search of buried gold and meets the charming and dangerous Long John Silver. Fast, clear and full of turns, it shaped our picture of pirates.",
    featured: true,
  },
  {
    id: "eighty-days",
    title: "Around the World in Eighty Days",
    author: "Jules Verne",
    year: 1872,
    genre: "Adventure",
    cover: "/covers/eighty-days.png",
    summary: "A precise English gentleman bets he can circle the globe in 80 days.",
    annotation:
      "Phileas Fogg and his servant Passepartout race by train, steamer and even elephant. The deadline creates constant suspense, and the ending depends on a clever detail.",
  },
  {
    id: "words-of-edification",
    title: "The Book of Words",
    author: "Abai Kunanbayuly",
    year: 1890,
    genre: "Philosophy",
    cover: "/covers/words-of-edification.png",
    summary: "Forty-five short prose reflections by the great Kazakh poet and thinker.",
    annotation:
      "Written between 1890 and 1898 and also known as the Words of Edification (Qara sözder), these short texts discuss education, work, honesty and the future of the Kazakh people.",
  },
];

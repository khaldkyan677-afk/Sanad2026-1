export type Question = {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export const questions: Question[] = [
  {
    id: 1,
    category: "Geography",
    question: "Which country has the largest land area in the world?",
    options: ["Canada", "China", "Russia", "United States"],
    correctIndex: 2,
    explanation:
      "Russia is the largest country by land area, spanning over 17 million square kilometers across two continents.",
  },
  {
    id: 2,
    category: "Science",
    question: "What is the chemical symbol for gold?",
    options: ["Gd", "Au", "Ag", "Go"],
    correctIndex: 1,
    explanation:
      "Gold's symbol is 'Au', derived from the Latin word 'aurum', meaning 'shining dawn'.",
  },
  {
    id: 3,
    category: "History",
    question: "In which year did the first human land on the Moon?",
    options: ["1965", "1969", "1972", "1959"],
    correctIndex: 1,
    explanation:
      "Apollo 11 landed on the Moon on July 20, 1969, with Neil Armstrong becoming the first person to walk on its surface.",
  },
  {
    id: 4,
    category: "Art",
    question: "Who painted the ceiling of the Sistine Chapel?",
    options: ["Leonardo da Vinci", "Raphael", "Michelangelo", "Donatello"],
    correctIndex: 2,
    explanation:
      "Michelangelo painted the Sistine Chapel ceiling between 1508 and 1512, a masterpiece of the High Renaissance.",
  },
  {
    id: 5,
    category: "Technology",
    question: "What does 'HTTP' stand for?",
    options: [
      "HyperText Transfer Protocol",
      "High Transfer Text Process",
      "HyperText Transmission Path",
      "Home Tool Transfer Protocol",
    ],
    correctIndex: 0,
    explanation:
      "HTTP stands for HyperText Transfer Protocol, the foundation of data communication on the web.",
  },
  {
    id: 6,
    category: "Nature",
    question: "What is the largest mammal on Earth?",
    options: ["African Elephant", "Blue Whale", "Giraffe", "Colossal Squid"],
    correctIndex: 1,
    explanation:
      "The blue whale is the largest animal known to have ever existed, reaching lengths of up to 30 meters.",
  },
  {
    id: 7,
    category: "Literature",
    question: "Who wrote the play 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    correctIndex: 1,
    explanation:
      "William Shakespeare wrote 'Romeo and Juliet' in the early stages of his career, around 1595.",
  },
  {
    id: 8,
    category: "Science",
    question: "How many planets are in our Solar System?",
    options: ["7", "8", "9", "10"],
    correctIndex: 1,
    explanation:
      "There are 8 planets since 2006, when Pluto was reclassified as a dwarf planet by the IAU.",
  },
];

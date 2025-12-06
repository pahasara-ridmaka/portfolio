export type Achievement = {
  id: string;
  title: string;
  date: string; // ISO timestamp
  description?: string;
  link?: string;
  tags?: string[];
};

export const achievements: Achievement[] = [
  {
    id: "a1",
    title: "HackX 9.0 Finalist",
    date: "Sep 29, 2024",
    description: "We,CODE9 from the University of Sri Jayewardenepura made it to the top 15 at HackX 9.0, standing out among 220+ projects! ",
    link: "/",
    tags: ["ideathon", "hackx"],
  },
//   {
//     id: "a2",
//     title: "Won Hackathon - TechSprint",
//     date: "",
//     description: "Built an accessibility-first web app and placed 1st in the hackathon.",
//     link: "https://example.com/hackathon",
//     tags: ["hackathon", "award"],
//   },
//   {
//     id: "a3",
//     title: "Open-sourced Utility Library",
//     date: "",
//     description: "Published a small but useful TypeScript library for date formatting.",
//     link: "https://github.com/example/repo",
//     tags: ["open-source", "typescript"],
//   },
];

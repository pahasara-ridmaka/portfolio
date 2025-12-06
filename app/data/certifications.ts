export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string; // ISO or friendly string
  url?: string;
  badge?: string;
  description?: string;
};

export const certifications: Certification[] = [
  {
    id: "8",
    title: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    date: "Sep 2024",
    url: "https://www.linkedin.com/in/pahasara-ridmaka/details/certifications/",
    description: "Designing, developing, and managing robust, secure, scalable cloud architectures."
  },
  {
    id: "7",
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "Dec 2023",
    url: "https://www.linkedin.com/in/pahasara-ridmaka/details/certifications/",
    description: "Designing, developing, and managing robust, secure, scalable cloud architectures."
  },
  {
    id: "6",
    title: "Python Programming",
    issuer: "University of Moratuwa",
    date: "Apr 2023",
    url: "https://www.linkedin.com/in/pahasara-ridmaka/details/certifications/",
    description: "Designing, developing, and managing robust, secure, scalable cloud architectures."
  },
  {
    id: "5",
    title: "Python(Basic)",
    issuer: "HackerRank",
    date: "Jan 2023",
    url: "https://www.linkedin.com/in/pahasara-ridmaka/details/certifications/",
    description: "Designing, developing, and managing robust, secure, scalable cloud architectures."
  },
  {
    id: "4",
    title: "Python for Beginners",
    issuer: "University of Moratuwa",
    date: "Jan 2023",
    url: "https://www.linkedin.com/in/pahasara-ridmaka/details/certifications/",
    description: "Designing, developing, and managing robust, secure, scalable cloud architectures."
  },
  {
    id: "3",
    title: "Web Design for Beginners",
    issuer: "University of Moratuwa",
    date: "Apr 2022",
    url: "https://www.linkedin.com/in/pahasara-ridmaka/details/certifications/",
    description: "Designing, developing, and managing robust, secure, scalable cloud architectures."
  },
  {
    id: "2",
    title: "HTML Essential Training",
    issuer: "LinkedIn",
    date: "Sep 2021",
    url: "https://www.linkedin.com/in/pahasara-ridmaka/details/certifications/",
    description: "Developing cloud applications and services on Microsoft Azure."
  },
  {
    id: "1",
    title: "Learning Python",
    issuer: "LinkedIn",
    date: "Sep 2021",
    url: "https://www.linkedin.com/in/pahasara-ridmaka/details/certifications/",
    description: "Developing, deploying and debugging cloud-based applications using AWS."
  }


];

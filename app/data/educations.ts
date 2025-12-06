export type Education = {
  id: string;
  school: string;
  degree: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  description?: string;
  url?: string;
  logo?: string;
};

export const educations: Education[] = [
  {
    id: "1",
    school: "University of Sri Jayewardenepura",
    degree: "Bachelor of Science",
    field: "Physical Science - ICT",
    startDate: "2023-05",
    endDate: "2026-10",
    location: "Sri Lanka",
    description: `Major Domains: Software Engineering |
Object-Oriented Programming | Data
Structures and Algorithms | Database
Systems and Administration | UI/UX |
Computer Networks and System
Administration | Embedded Systems |
Mobile Technologies and Application
Development | AI | Software Quality
Assurance | Software Architecture | Data mining and Warehousing | Visual Computing | Human Computer Interaction | Computer Networks | Computer Hardware | Complex Numbers and
Vectors | Linear Algebra | MATLAB |
Analog and Digital Electronics | Quantum
Mechanics, ...`,
    url: "https://www.sjp.ac.lk/",
  },
  {
    id: "2",
    school: "B/Dharmadutha College",
    degree: "Secondary Education",
    field: "G.C.E. Advanced Level",
    startDate: "2017",
    endDate: "2020",
    location: "Badulla, Sri Lanka",
    description:
      "I did my Advanced Level in the stream of Physical Science with subjects including Physics, ICT, and Combined Mathematics.",
    url: "https://dharmaduthacollege.lk/",
  },
  {
    id: "3",
    school: "Am/Panama Maha Vidayalaya",
    degree: "Primary Education",
    field: "G.C.E. Ordinary Level",
    startDate: "2006",
    endDate: "2016",
    location: "Panama, Sri Lanka",
    description:
      "I completed my Ordinary Level education here, covering a broad curriculum that laid the foundation for my future studies.",
    url: "https://www.facebook.com/panamamv/",
  },
];

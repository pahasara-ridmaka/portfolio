export interface Post {
  id: string;
  name: string;
  handle: string;
  text: string;
  time: string;
  url?: string;
  previewImage?: string;
  linkedWord?: string;
  linkedUrl?: string;
}

export const posts: Post[] = [

  {
    id: "1",
    name: "hii",
    handle: "pahas",
    text: "hello word",
    time: "Jan 1, 2017",

    
  },
  {
    id: "2",
    name: "uni life",
    handle: "pahas",
    text: "started studying ict at department of computer science, faculty of applied sciences, university of sri jayewardenepura",
    time: "May 23, 2023",

    
  },
  {
    id: "3",
    name: "working on my projects",
    handle: "pahas",
    text: "see projects i'm working on", // removed the {asdasd} placeholder
    time: "Dec 5, 2025",
    linkedWord: "projects", // this word should be rendered as clickable
    linkedUrl: "/projects", // link target for the clickable word
  },
];

export default posts;

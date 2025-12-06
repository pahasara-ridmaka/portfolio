export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  createdAt: string; // ISO timestamp

  // Add optional fields used by UI
  featuredImage?: string;
  tags?: string[]; // Add optional tags property so consumers can use (post.tags || [])
  summary?: string; // Add optional summary property so components can use post.summary safely
};

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Welcome to the Blog",
    slug: "welcome",
    excerpt: "Introductory post about what you'll find here — thoughts, code, and projects.",
    content: `Python is a programming language that allows us to write different types of methods in our classes. Two important types of methods are static methods and class methods. Understanding the difference between them can help us write better, more efficient code.

What is a Static Method?
A static method is a method that belongs to a class, but it doesn’t use the class itself or its instances. This means that inside a static method, we don’t have access to the class’s attributes or other methods directly. Instead, static methods are used when we want to perform a task that is related to the class but doesn’t require information from it.

To define a static method, we use the @staticmethod decorator. Here’s an example:

class MathHelper:


    @staticmethod
    def add(a, b):
        return a + b

        
In this example, the add method can be called without creating an instance of the MathHelper class. We can call it like this:

result = MathHelper.add(3, 5)
print(result)  # Output: 8
What is a Class Method?
A class method, on the other hand, is a method that belongs to the class and has access to the class itself. This means that inside a class method, we can access and modify class variables. To define a class method, we use the @classmethod decorator. The first parameter of a class method is always cls, which refers to the class itself.`,
    createdAt: new Date().toISOString(),
    coverImage: "https://miro.medium.com/v2/resize:fit:786/format:webp/1*uNbNwDmgAMP0kZyYEz7NVw.png",
    featuredImage: "https://miro.medium.com/v2/resize:fit:786/format:webp/1*uNbNwDmgAMP0kZyYEz7NVw.png",
    tags: ["intro", "welcome"], // optional; add if relevant
    summary: "Introductory post about the project, goals, and roadmap.",
  },
  {
    id: "2",
    title: "A quick note on design systems",
    slug: "design-systems",
    excerpt: "Why design systems matter and a small set of principles I follow.",
    content: `Design systems are about consistency, growth, and developer ergonomics. This post covers a few principles:
- system tokens
- componentization
- accessible defaults

More in-depth notes will follow.`,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
    tags: ["design", "systems"], // optional; add if relevant
    summary: undefined, // summary is optional and can be omitted if you don't have one
  },
  {
    id: "3",
    title: "Tools I use daily",
    slug: "tools-i-use",
    excerpt: "Short breakdown of the tools and services that speed up my workflow.",
    content: `A short list: TypeScript, Next.js, Tailwind, GitHub Actions, and VS Code. Small configuration saves time.`,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(), // 1 week ago
    tags: ["tools", "workflow"], // optional; add if relevant
    summary: undefined, // summary is optional and can be omitted if you don't have one
  },
  {
    id: "4",
    title: "My First Post",
    slug: "first-post",
    excerpt: "This is my first post.",
    content: "Hello world!\n\nThis is a blog post with a local image.",
    createdAt: "2025-01-01",
    coverImage: "/images/posts/post1.jpg", // local relative path (public/images/posts/post1.jpg)
  },
  {
    id: "5",
    title: "Remote Image Post",
    slug: "remote-image-post",
    excerpt: "Remote image fallback test",
    content: "Content with a remote image.",
    createdAt: "2025-02-01",
    coverImage: "https://picsum.photos/1200/800", // remote image
  },
  {
    id: "6",
    title: "No Image Post",
    slug: "no-image-post",
    excerpt: "Post without image; should fall back to sample.",
    content: "No image here.",
    createdAt: "2025-03-01",
    // no coverImage: fallback will be used
  },
];

export function getAllPosts(): BlogPost[] {
  return blogPosts;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

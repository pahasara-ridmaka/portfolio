export type Tool = {
  id: string;
  title: string;
  description: string;
  url: string;
  screenshot?: string;
  createdAt: string;
};

// Example tools. Replace URLs and descriptions with your real tools.
export const tools: Tool[] = [
  // {
  //   id: "tool-1",
  //   title: "JSON Formatter",
  //   description: "Quickly format and validate JSON payloads.",
  //   url: "https://tools.example.com/json-formatter",
  //   screenshot: "/images/tool-json.png",
  //   createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  // },
  // {
  //   id: "tool-2",
  //   title: "Color Contrast Checker",
  //   description: "Check WCAG contrast ratios and preview accessible color combinations.",
  //   url: "https://tools.example.com/contrast",
  //   screenshot: "/images/tool-contrast.png",
  //   createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
  // },
  // {
  //   id: "tool-3",
  //   title: "Local API Tester",
  //   description: "Create and test HTTP requests against your local endpoints.",
  //   url: "https://tools.example.com/api-tester",
  //   screenshot: "/images/tool-api.png",
  //   createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20).toISOString(),
  // },
  // // add more tools here...
];

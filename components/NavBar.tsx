import Link from "next/link";

const NavItem = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 transition-colors w-full"
  >
    {children}
  </Link>
);

export default function NavBar() {
  return (
    <aside className="w-full md:w-72 p-4">
      <nav className="flex flex-col gap-1 sticky top-6 overflow-hidden rounded-lg">
        {/* <h1 className="text-2xl font-bold px-3 py-2">Portfolio</h1> */}
        <NavItem href="/">Home</NavItem>
        <NavItem href="/projects">Projects</NavItem>
        <NavItem href="/certifications">Certifications</NavItem>
        <NavItem href="/achievements">Achievements</NavItem>
        <NavItem href="/education">Education</NavItem>
        <NavItem href="/resume">Resume</NavItem>
        <NavItem href="/tools">My Toolkit</NavItem>
        <NavItem href="/blog">Blog</NavItem>
        <NavItem href="/contact">Contact</NavItem>
      </nav>
    </aside>
  );
}

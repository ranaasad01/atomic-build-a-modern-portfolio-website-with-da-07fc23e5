export interface NavLink {
  label: string;
  href: string;
  type: "route" | "anchor";
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  href: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  category: string;
}

export const BRAND = {
  name: "Alex Mercer",
  tagline: "Creative Developer",
  email: "hello@alexmercer.dev",
  github: "https://github.com/alexmercer",
  twitter: "https://twitter.com/alexmercer",
  linkedin: "https://linkedin.com/in/alexmercer",
} as const;

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", type: "route" },
  { label: "Projects", href: "/projects", type: "route" },
  { label: "About", href: "/about", type: "route" },
  { label: "Contact", href: "/contact", type: "route" },
];
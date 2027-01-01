import type { Site, Metadata, Socials } from "@types";
export const SITE: Site = {
  NAME: "Asmira Patil",
  EMAIL: "asmirap4til@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 0,
  NUM_WORKS_ON_HOMEPAGE: 2,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};
export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Asmira Patil — Computer Science at UC Irvine. Software engineering, AI research, and programming education.",
};
export const BLOG: Metadata = { TITLE: "Writing", DESCRIPTION: "Notes by Asmira Patil." };
export const WORK: Metadata = { TITLE: "Work", DESCRIPTION: "Asmira Patil’s software, AI research, and programming education experience." };
export const PROJECTS: Metadata = { TITLE: "Projects", DESCRIPTION: "Software and AI projects by Asmira Patil, with case studies and source links." };
export const SOCIALS: Socials = [
  { NAME: "github", HREF: "https://github.com/asmirap" },
  { NAME: "linkedin", HREF: "https://www.linkedin.com/in/asmirapatil" },
];

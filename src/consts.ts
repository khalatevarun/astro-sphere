import type { Site, Page, Links, Socials } from "@types"

// Global
export const SITE: Site = {
  TITLE: "Varun Khalate",
  DESCRIPTION: "Varun Khalate is a frontend-leaning full-stack engineer at PayPal, previously Groww (YC W18). Case studies, projects, open source and writing.",
  AUTHOR: "Varun Khalate",
}

// Work Page
export const WORK: Page = {
  TITLE: "Professional Experience & Education",
  DESCRIPTION: "Places I have worked.",
}

// Blog Page
export const BLOG: Page = {
  TITLE: "Blog",
  DESCRIPTION: "Writing on topics I am passionate about.",
}

// Projects Page 
export const PROJECTS: Page = {
  TITLE: "Projects",
  DESCRIPTION: "Recent projects I have worked on.",
}

// Open Source Page
export const OPENSOURCE: Page = {
  TITLE: "Open Source Contributions",
  DESCRIPTION: "Open source projects I have contributed to.",
}

// Hackathons Page
export const HACKATHONS: Page = {
  TITLE: "Hackathons",
  DESCRIPTION: "Hackathons I've participated in and my submission demos.",
}

// Case Study Page
export const PROOFOFWORK: Page = {
  TITLE: "Case Study",
  DESCRIPTION: "Whenever I come across a client-heavy product, I open DevTools. These are the times I found something peculiar.",
}

// Search Page
export const SEARCH: Page = {
  TITLE: "Search",
  DESCRIPTION: "Search all posts and projects by keyword.",
}

// Links
export const LINKS: Links = [
  
  { 
    TEXT: "Home", 
    HREF: "/", 
  },
  {
    TEXT: "Open Source",
    HREF: "/opensource",
  },
  {
    TEXT: "Case Study",
    HREF: "/case-study",
  },
  { 
    TEXT: "Projects", 
    HREF: "/projects", 
  },
  { 
    TEXT: "Hackathons", 
    HREF: "/hackathons", 
  },
  { 
    TEXT: "Blog", 
    HREF: "/blog", 
  },
  { 
    TEXT: "Experience", 
    HREF: "/work", 
  }
  
]

// Socials
export const SOCIALS: Socials = [
  { 
    NAME: "Email",
    ICON: "email", 
    TEXT: "varunk.career@gmail.com",
    HREF: "mailto:varunk.career@gmail.com",
  },
  { 
    NAME: "Github",
    ICON: "github",
    TEXT: "khalatevarun",
    HREF: "https://github.com/khalatevarun/"
  },
  { 
    NAME: "LinkedIn",
    ICON: "linkedin",
    TEXT: "varun-khalate",
    HREF: "https://www.linkedin.com/in/varun-khalate/",
  },
  { 
    NAME: "X",
    ICON: "twitter-x",
    TEXT: "varunhnk",
    HREF: "https://x.com/varunhnk",
  },
]

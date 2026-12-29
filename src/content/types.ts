export type Job = {
  company: string;
  role: string;
  period: string;
  lead: string;
  points: string[];
  stack: string;
};

export type Project = {
  title: string;
  description: string;
  url: string;
  linkLabel: string;
  image: string;
  alt: string;
};

export type Content = {
  lang: "en" | "pt-BR";
  meta: { title: string; description: string };
  skip: string;
  nav: {
    open: string;
    close: string;
    label: string;
    work: string;
    projects: string;
    about: string;
    contact: string;
  };
  switchLanguage: { label: string; href: string; lang: string };
  hero: {
    intro: string;
    email: string;
  };
  work: {
    title: string;
    intro: string;
    stackLabel: string;
    jobs: Job[];
    earlierTitle: string;
    earlier: { period: string; text: string }[];
  };
  projects: { title: string; intro: string; items: Project[] };
  mobile: { title: string; text: string; link: string; href: string };
  about: {
    title: string;
    paragraphs: string[];
    skills: { name: string; items: string }[];
    educationTitle: string;
    education: { course: string; school: string }[];
    languages: string;
  };
  contact: {
    title: string;
    text: string;
    copy: string;
    copied: string;
    source: string;
  };
};

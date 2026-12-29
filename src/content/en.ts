import type { Content } from "./types";

export const en: Content = {
  lang: "en",
  meta: {
    title: "Roni Paschoal, front-end and full stack web developer",
    description:
      "Web developer with over 8 years of experience in software: React, Next.js, TypeScript, Angular and Node.js. Mercado Pago, TOTVS and Setfin.",
  },
  skip: "Skip to content",
  nav: {
    open: "Menu",
    close: "Close",
    label: "Main",
    work: "Experience",
    projects: "Projects",
    about: "About",
    contact: "Contact",
  },
  switchLanguage: { label: "Português", href: "/br", lang: "pt-BR" },
  hero: {
    intro:
      "I'm a web developer. I build interfaces in React, Next.js and Angular, and the Node.js APIs behind them.",
    email: "Send an email",
  },
  work: {
    title: "Experience on the web",
    intro:
      "A backoffice, a large SPA, a product from scratch and a legacy migration.",
    stackLabel: "Technologies",
    jobs: [
      {
        company: "Mercado Pago",
        role: "Software Engineer",
        period: "Jul 2025 to Jun 2026",
        lead: "I worked on the backoffice that teams in Argentina, Brazil and Mexico use to configure the app's home shortcuts, menu and tab bar.",
        points: [
          "Raised front-end test coverage from 0% to over 80% with Jest.",
          "Built campaign banner management, with live preview and form validation.",
          "Connected the front end to Go REST APIs through a Node.js BFF, and wrote Go endpoints with hexagonal architecture.",
          "Built a Claude Code plugin that automates updating the shortcut URLs.",
        ],
        stack:
          "React, TypeScript, Formik, Yup, SCSS, Node.js, Go, MySQL, Jest, Datadog, Grafana",
      },
      {
        company: "TOTVS",
        role: "Mid-level Front-End Developer",
        period: "Dec 2021 to Feb 2022",
        lead: "I built and maintained features in a large Angular SPA for the hotel industry.",
        points: [
          "Worked with RxJS, NgRx, Reactive Forms and lazy loading.",
          "Wrote unit and end-to-end tests with Jasmine, Karma, Jest and Cypress.",
          "Sped up Azure DevOps pipelines with dependency caching and incremental runs through Nx.",
        ],
        stack:
          "Angular, TypeScript, RxJS, NgRx, PO UI, PrimeNG, Cypress, Nx, Azure DevOps",
      },
      {
        company: "Setfin",
        role: "Front-End Developer, freelance",
        period: "Sep 2021 to Aug 2022",
        lead: "I built the web application for this micro-entrepreneur fintech on my own, from architecture to MVP.",
        points: [
          "Created an in-house design system with 24 reusable components.",
          "Built the back end too, with NestJS, TypeORM and PostgreSQL.",
          "Set up CI/CD with GitHub Actions and Docker, deploying to Kubernetes (GKE).",
        ],
        stack:
          "React, Next.js, TypeScript, Redux Toolkit, NestJS, PostgreSQL, Docker, Kubernetes",
      },
      {
        company: "Ilog Tecnologia",
        role: "Front-End Developer",
        period: "Dec 2020 to Dec 2021",
        lead: "I maintained AngularJS applications and introduced React with TypeScript in a micro frontends architecture.",
        points: [
          "Delivered new features and continuous improvements to the existing applications.",
          "Built custom interfaces for clients.",
        ],
        stack: "React, TypeScript, AngularJS, Sass, micro frontends",
      },
    ],
    earlierTitle: "Before that",
    earlier: [
      {
        period: "2016 to 2020",
        text: "Realiplasticos: company website in PHP, SEO and 3D product renders.",
      },
      {
        period: "2014 to 2016",
        text: "Comptask: web systems, APIs and hybrid apps with AngularJS, PHP and MySQL.",
      },
    ],
  },
  projects: {
    title: "Live projects",
    intro: "Sites you can open right now, and a game with open source code.",
    items: [
      {
        title: "Setfin",
        description:
          "The fintech's company website, server-rendered with Next.js and TypeScript.",
        url: "https://setfin.vercel.app/",
        linkLabel: "Open the Setfin site",
        image: "/images/work/setfin.webp",
        alt: "Setfin home page, with a headline on the left and a blue illustration on the right",
      },
      {
        title: "Action Quality",
        description:
          "Company website for a software quality consultancy, in Next.js and Sass.",
        url: "https://action-quality.vercel.app/",
        linkLabel: "Open the Action Quality site",
        image: "/images/work/action-quality.webp",
        alt: "Action Quality home page, with the logo over interlocking triangles",
      },
      {
        title: "Reali Plásticos",
        description:
          "Company website in PHP. Besides the code, I made the 3D images, the UX and the SEO.",
        url: "https://www.realiplasticos.com.br/",
        linkLabel: "Open the Reali Plásticos site",
        image: "/images/work/reali.webp",
        alt: "Reali Plásticos home page, with a 3D perfume bottle",
      },
      {
        title: "My first portfolio",
        description: "The first version of this site, made with AngularJS.",
        url: "https://angular.ronipaschoal.com.br/",
        linkLabel: "Open the first portfolio",
        image: "/images/work/angularjs.webp",
        alt: "Old portfolio, with the RP logo over a sunset and barbed wire",
      },
      {
        title: "O Eremita do Iceberg",
        description: "A JavaScript game starring a character made by a friend.",
        url: "https://github.com/ronipaschoal/eremita",
        linkLabel: "See the game's code",
        image: "/images/work/eremita.webp",
        alt: "Game start screen, with the hermit standing on ice and a Play button",
      },
    ],
  },
  mobile: {
    title: "Looking for a mobile developer?",
    text: "I also build Flutter apps for Android, iOS and SmartPOS. That work has its own site, made with Flutter.",
    link: "See my mobile site",
    href: "https://ronipaschoal.com.br/en",
  },
  about: {
    title: "About me",
    paragraphs: [
      "I've been developing software for over 8 years. My first degree was in Design, at UFRJ, and it still shows in what I do: I care about the architecture as much as what people see and touch.",
      "I believe a good solution goes beyond working. It balances technical quality, simplicity and user experience.",
      "I use AI every day, mainly Claude Code, to refactor, generate tests and investigate bugs.",
    ],
    skills: [
      {
        name: "Interface",
        items:
          "React, Next.js, TypeScript, Angular, Redux Toolkit, RxJS, Tailwind, Sass",
      },
      {
        name: "Server",
        items: "Node.js, NestJS, Express, Go, PostgreSQL, MySQL",
      },
      { name: "Testing", items: "Jest, Cypress, Jasmine, Karma" },
      {
        name: "Delivery",
        items: "GitHub Actions, Azure DevOps, Docker, Kubernetes, Datadog",
      },
    ],
    educationTitle: "Education",
    education: [
      {
        course: "MBA in Software Engineering",
        school: "USP, expected in 2028",
      },
      {
        course: "Postgraduate degree in Mobile Application Development",
        school: "IFSP, 2019",
      },
      { course: "Internet Systems Technology", school: "IFSP, 2016" },
      { course: "Design and Applied Arts", school: "UFRJ, 2009" },
    ],
    languages: "Native Portuguese and intermediate English.",
  },
  contact: {
    title: "Let's talk",
    text: "Tell me what you're building.",
    copy: "Copy email",
    copied: "Email copied",
    source: "Source code of this site",
  },
};

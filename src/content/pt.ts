import type { Content } from "./types";

export const pt: Content = {
  lang: "pt-BR",
  meta: {
    title: "Roni Paschoal, desenvolvedor web front-end e full stack",
    description:
      "Desenvolvedor web com mais de 8 anos de experiência em software: React, Next.js, TypeScript, Angular e Node.js. Mercado Pago, TOTVS e Setfin.",
  },
  skip: "Pular para o conteúdo",
  nav: {
    open: "Menu",
    close: "Fechar",
    label: "Principal",
    work: "Experiência",
    projects: "Projetos",
    about: "Sobre",
    contact: "Contato",
  },
  switchLanguage: { label: "English", href: "/", lang: "en" },
  hero: {
    intro:
      "Sou desenvolvedor web. Construo interfaces em React, Next.js e Angular, e as APIs em Node.js que ficam atrás delas.",
    email: "Enviar e-mail",
  },
  work: {
    title: "Experiência na web",
    intro:
      "Backoffice, SPA de grande porte, produto do zero e migração de legado.",
    stackLabel: "Tecnologias",
    jobs: [
      {
        company: "Mercado Pago",
        role: "Engenheiro de Software",
        period: "Jul/2025 a jun/2026",
        lead: "Evoluí o backoffice que equipes da Argentina, do Brasil e do México usam para configurar os atalhos da home, o menu e a tab bar do aplicativo.",
        points: [
          "Elevei a cobertura de testes do front-end de 0% para mais de 80%, com Jest.",
          "Criei o gerenciamento de banners de campanhas, com live preview e validação de formulários.",
          "Integrei o front-end a APIs REST em Go por um BFF em Node.js, e desenvolvi endpoints em Go com arquitetura hexagonal.",
          "Desenvolvi um plugin para Claude Code que automatiza a atualização de URLs dos atalhos.",
        ],
        stack:
          "React, TypeScript, Formik, Yup, SCSS, Node.js, Go, MySQL, Jest, Datadog, Grafana",
      },
      {
        company: "TOTVS",
        role: "Desenvolvedor Front-End Pleno",
        period: "Dez/2021 a fev/2022",
        lead: "Desenvolvi e mantive funcionalidades em uma SPA Angular de grande porte para hotelaria.",
        points: [
          "Trabalhei com RxJS, NgRx, Reactive Forms e lazy loading.",
          "Escrevi testes unitários e de ponta a ponta com Jasmine, Karma, Jest e Cypress.",
          "Otimizei os pipelines no Azure DevOps com cache de dependências e execução incremental via Nx.",
        ],
        stack:
          "Angular, TypeScript, RxJS, NgRx, PO UI, PrimeNG, Cypress, Nx, Azure DevOps",
      },
      {
        company: "Setfin",
        role: "Desenvolvedor Front-End, freelance",
        period: "Set/2021 a ago/2022",
        lead: "Desenvolvi sozinho a aplicação web desta fintech para microempreendedores, da arquitetura ao MVP.",
        points: [
          "Criei um design system próprio com 24 componentes reutilizáveis.",
          "Construí também o back-end, com NestJS, TypeORM e PostgreSQL.",
          "Configurei o CI/CD com GitHub Actions e Docker, com deploy em Kubernetes (GKE).",
        ],
        stack:
          "React, Next.js, TypeScript, Redux Toolkit, NestJS, PostgreSQL, Docker, Kubernetes",
      },
      {
        company: "Ilog Tecnologia",
        role: "Desenvolvedor Front-End",
        period: "Dez/2020 a dez/2021",
        lead: "Mantive aplicações em AngularJS e introduzi React com TypeScript em uma arquitetura de micro frontends.",
        points: [
          "Entreguei novas funcionalidades e melhorias contínuas nas aplicações existentes.",
          "Desenvolvi interfaces personalizadas para clientes.",
        ],
        stack: "React, TypeScript, AngularJS, Sass, micro frontends",
      },
    ],
    earlierTitle: "Antes disso",
    earlier: [
      {
        period: "2016 a 2020",
        text: "Realiplasticos: site institucional em PHP, SEO e renderizações 3D de produtos.",
      },
      {
        period: "2014 a 2016",
        text: "Comptask: sistemas web, APIs e apps híbridos com AngularJS, PHP e MySQL.",
      },
    ],
  },
  projects: {
    title: "Projetos no ar",
    intro: "Sites que você pode abrir agora, e um jogo com o código aberto.",
    items: [
      {
        title: "Setfin",
        description:
          "Site institucional da fintech, com renderização no servidor em Next.js e TypeScript.",
        url: "https://setfin.vercel.app/",
        linkLabel: "Abrir o site da Setfin",
        image: "/images/work/setfin.webp",
        alt: "Página inicial da Setfin, com título à esquerda e ilustração azul à direita",
      },
      {
        title: "Action Quality",
        description:
          "Site institucional de uma consultoria de qualidade de software, em Next.js e Sass.",
        url: "https://action-quality.vercel.app/",
        linkLabel: "Abrir o site da Action Quality",
        image: "/images/work/action-quality.webp",
        alt: "Página inicial da Action Quality, com o logotipo sobre triângulos entrelaçados",
      },
      {
        title: "Reali Plásticos",
        description:
          "Site institucional em PHP. Além do código, fiz as imagens 3D, a UX e o SEO.",
        url: "https://www.realiplasticos.com.br/",
        linkLabel: "Abrir o site da Reali Plásticos",
        image: "/images/work/reali.webp",
        alt: "Página inicial da Reali Plásticos, com um frasco de perfume em 3D",
      },
      {
        title: "Meu primeiro portfólio",
        description: "A primeira versão deste site, feita em AngularJS.",
        url: "https://angular.ronipaschoal.com.br/",
        linkLabel: "Abrir o primeiro portfólio",
        image: "/images/work/angularjs.webp",
        alt: "Portfólio antigo, com o logotipo RP sobre um pôr do sol e arame farpado",
      },
      {
        title: "O Eremita do Iceberg",
        description:
          "Jogo em JavaScript com o personagem criado por um amigo.",
        url: "https://github.com/ronipaschoal/eremita",
        linkLabel: "Ver o código do jogo",
        image: "/images/work/eremita.webp",
        alt: "Tela inicial do jogo, com o eremita em pé sobre o gelo e um botão Play",
      },
    ],
  },
  mobile: {
    title: "Procura alguém para mobile?",
    text: "Também desenvolvo aplicativos em Flutter para Android, iOS e SmartPOS. Esse trabalho tem um site próprio, feito em Flutter.",
    link: "Ver meu site de mobile",
    href: "https://ronipaschoal.com.br/",
  },
  about: {
    title: "Sobre mim",
    paragraphs: [
      "Desenvolvo software há mais de 8 anos. Minha primeira formação foi em Design, na UFRJ, e isso ainda aparece no que faço: gosto de cuidar tanto da arquitetura quanto do que a pessoa vê e toca.",
      "Acredito que uma boa solução vai além de funcionar. Ela equilibra qualidade técnica, simplicidade e experiência de uso.",
      "Uso IA no dia a dia, principalmente Claude Code, para refatorar, gerar testes e investigar bugs.",
    ],
    skills: [
      {
        name: "Interface",
        items:
          "React, Next.js, TypeScript, Angular, Redux Toolkit, RxJS, Tailwind, Sass",
      },
      {
        name: "Servidor",
        items: "Node.js, NestJS, Express, Go, PostgreSQL, MySQL",
      },
      { name: "Testes", items: "Jest, Cypress, Jasmine, Karma" },
      {
        name: "Entrega",
        items: "GitHub Actions, Azure DevOps, Docker, Kubernetes, Datadog",
      },
    ],
    educationTitle: "Formação",
    education: [
      {
        course: "MBA em Engenharia de Software",
        school: "USP, conclusão prevista para 2028",
      },
      {
        course: "Especialização em Aplicações para Dispositivos Móveis",
        school: "IFSP, 2019",
      },
      {
        course: "Tecnologia em Sistemas para Internet",
        school: "IFSP, 2016",
      },
      { course: "Design e Artes Aplicadas", school: "UFRJ, 2009" },
    ],
    languages: "Português nativo e inglês intermediário.",
  },
  contact: {
    title: "Vamos conversar",
    text: "Conte o que você está construindo.",
    copy: "Copiar e-mail",
    copied: "E-mail copiado",
    source: "Código deste site",
  },
};

import Image from "next/image";
import type { Content } from "@/content/types";
import { profile } from "@/content/profile";
import CopyEmail from "./copy-email";
import HeaderBar from "./header-bar";
import Menu from "./menu";
import Parallax from "./parallax";
import {
  Circuit,
  CodeCloud,
  CodeWire,
  GROUND,
  Lights,
  Network,
  PixelDisc,
  Racks,
  Signal,
} from "./scenery";

const Header = ({ content }: { content: Content }) => {
  const { nav, switchLanguage } = content;
  const links = [
    { href: "#work", label: nav.work },
    { href: "#projects", label: nav.projects },
    { href: "#about", label: nav.about },
    { href: "#contact", label: nav.contact },
  ];

  return (
    <HeaderBar>
      <div className="wrap flex h-16 items-center gap-5 md:h-18 md:gap-8">
        <span className="logo block size-11 md:size-13" aria-hidden="true" />
        <nav aria-label={nav.label} className="ml-auto hidden md:block">
          <ul className="flex gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="flex h-11 items-center font-semibold decoration-2 underline-offset-8 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={switchLanguage.href}
          lang={switchLanguage.lang}
          hrefLang={switchLanguage.lang}
          className="text-link ml-auto md:ml-0"
        >
          {switchLanguage.label}
        </a>
        <Menu
          label={nav.label}
          open={nav.open}
          close={nav.close}
          links={links}
        />
      </div>
    </HeaderBar>
  );
};

/** Sunset over the servers. The signature writes itself, then sinks behind them. */
const Hero = ({ hero }: { hero: Content["hero"] }) => (
  <section
    data-scene="start"
    className="sky-dusk relative isolate h-svh min-h-[38rem] overflow-clip"
  >
    <PixelDisc
      y={0.75}
      color="#ffd58a"
      className="top-[20%] right-[12%] size-[min(56vw,26rem)] md:right-[17%]"
    />
    <CodeCloud seed={3} y={0.62} color="#ffe0b8" className="top-[15%] left-[-22%] w-[62vw] md:left-[5%] md:w-[24vw]" />
    <CodeCloud seed={8} y={0.5} color="#fbc49f" className="top-[30%] right-[-20%] w-[64vw] md:right-[-5%] md:w-[27vw]" />
    <Racks seed={7} y={0.45} color="#ea9069" lights="#f9b48e" amplitude={210} className="top-[45%] h-[60%]" />
    <Racks seed={21} y={0.36} color="#d06a4c" lights="#ffd58a" amplitude={150} className="top-[55%] h-[60%]" />
    <h1
      data-y={0.24}
      className="scenery bottom-[42%] text-center font-signature text-[min(23.5vw,20svh)] leading-[0.95] font-normal text-ground md:bottom-[36%] md:text-[min(15vw,40svh)]"
    >
      <span className="signature block md:inline-block">Roni</span>{" "}
      <span className="signature block [animation-delay:0.9s] md:inline-block">
        Paschoal
      </span>
    </h1>
    <CodeWire posts={false} strands={[205]} y={0.05} className="bottom-[37%] h-32 text-ground md:bottom-[33%]" />
    <Racks seed={33} color={GROUND} amplitude={40} className="top-[61%] h-[60%] md:top-[67%]" />
    <div
      data-y={-0.08}
      data-wide=""
      className="absolute inset-x-0 bottom-0 pb-8 md:pb-10"
    >
      <div className="wrap flex flex-col justify-between gap-x-12 gap-y-1 md:flex-row md:items-end">
        <p className="max-w-[40ch] text-lg leading-snug max-[22rem]:text-base md:text-2xl md:leading-snug">
          {hero.intro}
        </p>
        <p className="flex gap-x-6 whitespace-nowrap">
          <a href={`mailto:${profile.email}`} className="text-link">
            {hero.email}
          </a>
          <a href={profile.linkedin} className="text-link">
            LinkedIn
          </a>
          <a href={profile.github} className="text-link">
            GitHub
          </a>
        </p>
      </div>
    </div>
  </section>
);

/** A circuit board at night. Each job has a trace that scrolling lights up. */
const Work = ({ work }: { work: Content["work"] }) => (
  <section
    id="work"
    data-scene="center"
    className="relative isolate overflow-clip bg-ground py-24 md:py-40"
  >
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <Circuit seed={41} buses={9} color="#1a3341" y={0.2} />
      <Circuit seed={52} buses={5} color="#24475a" y={0.06} />
      <Lights seed={6} count={34} size={2.4} color="#ffd58a" y={-0.08} />
    </div>

    <div className="wrap">
      <div data-scene="center">
        <h2 data-x={0.12} className="section-title">
          {work.title}
        </h2>
        <p className="mt-8 max-w-[45ch] text-xl text-haze">{work.intro}</p>
      </div>

      <div className="mt-24 space-y-28 md:mt-40 md:space-y-52">
        {work.jobs.map((job, index) => (
          <article
            key={job.company}
            data-scene="center"
            className={`relative ${index % 2 ? "md:pl-[28%]" : "md:pr-[28%]"}`}
          >
            <Signal
              className={`top-0 hidden h-full w-[22%] md:block ${index % 2 ? "left-0" : "right-0"}`}
            />
            <div data-scene="center">
              <h3
                data-x={0.25}
                className="text-[clamp(3.25rem,15.5vw,8.5rem)] leading-[0.85] text-sun"
              >
                {job.company}
              </h3>
            </div>
            <div data-y={0.02} data-wide="" className="mt-8">
              <p className="font-semibold">{job.role}</p>
              <p className="text-haze">{job.period}</p>
            </div>
            <div data-y={-0.05} data-wide="" className="mt-6 max-w-[62ch]">
              <p className="text-xl leading-normal md:text-2xl md:leading-normal">
                {job.lead}
              </p>
              <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-sun">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-5 text-haze">
                <span className="font-semibold">{work.stackLabel}:</span>{" "}
                {job.stack}
              </p>
            </div>
          </article>
        ))}

        <div>
          <h3 className="text-5xl">{work.earlierTitle}</h3>
          <dl className="mt-6 grid gap-x-12 gap-y-5 md:grid-cols-2">
            {work.earlier.map((item) => (
              <div key={item.period}>
                <dt className="text-haze">{item.period}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </section>
);

/** The night sky as a network, with each project floating at its own depth. */
const Projects = ({
  projects,
  mobile,
}: {
  projects: Content["projects"];
  mobile: Content["mobile"];
}) => (
  <section
    id="projects"
    data-scene="center"
    className="relative isolate overflow-clip bg-linear-to-b from-ground to-night to-30% py-24 md:py-40"
  >
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <Lights seed={11} count={150} size={1.3} color="#ffffff" y={0.3} />
      <Network seed={12} count={46} size={2.5} color="#8fc3d6" y={0.18} />
      <Network seed={19} count={14} size={3} color="#ffd58a" y={0.05} />
      <PixelDisc y={0.24} color="#2a5570" className="top-[30%] right-[-14%] size-[min(80vw,34rem)] md:right-[-4%]" />
    </div>

    <div className="wrap">
      <div data-scene="center">
        <h2 data-x={0.12} className="section-title">
          {projects.title}
        </h2>
        <p className="mt-8 max-w-[45ch] text-xl text-haze">{projects.intro}</p>
      </div>

      <ul className="mt-20 grid gap-y-20 md:mt-36 md:grid-cols-12 md:gap-x-10 md:gap-y-32">
        {projects.items.map((project, index) => (
          <li
            key={project.title}
            data-scene="center"
            className={
              [
                "md:col-span-9",
                "md:col-span-6",
                "md:col-span-5 md:col-start-8 md:mt-56",
                "md:col-span-5",
                "md:col-span-6 md:col-start-7 md:mt-40",
              ][index]
            }
          >
            <div data-y={[0.04, 0.1, -0.12, 0.08, -0.1][index]} data-wide="">
              {/* The picture moves inside its frame, like a view from a window. */}
              <p
                aria-hidden="true"
                className="truncate bg-[#0b1820] px-4 py-2 text-sm text-haze"
              >
                {new URL(project.url).host}
              </p>
              <div className="relative aspect-[40/21] overflow-hidden">
                <div data-y={0.04} className="absolute inset-x-0 -inset-y-[9.5%]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(width >= 48rem) 60vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <h3 className="mt-5 text-4xl md:text-5xl">{project.title}</h3>
              <p className="mt-2 max-w-[48ch]">{project.description}</p>
              <a href={project.url} className="text-link text-sun">
                {project.linkLabel}
              </a>
            </div>
          </li>
        ))}
      </ul>

      <aside data-scene="center" className="mt-32 md:mt-56 md:pl-[28%]">
        <h2 data-x={0.2} className="text-5xl text-sun md:text-7xl">
          {mobile.title}
        </h2>
        <p className="mt-5 max-w-[48ch] text-xl">{mobile.text}</p>
        <a href={mobile.href} className="text-link mt-2">
          {mobile.link}
        </a>
      </aside>
    </div>
  </section>
);

/** Daybreak: the page scrolls through the sunrise and into the morning. */
const About = ({ about }: { about: Content["about"] }) => (
  <section
    data-scene="start"
    className="sky-dawn relative isolate overflow-clip pt-[95svh] pb-24 text-ground md:pb-40"
  >
    <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[150svh]">
      <CodeCloud seed={14} y={0.35} color="#7ea6ae" className="top-[12%] left-[-6%] w-[64vw] md:left-[8%] md:w-[26vw]" />
      <CodeCloud seed={15} y={0.22} color="#fbc9a5" className="top-[26%] right-[-14%] w-[76vw] md:right-[4%] md:w-[34vw]" />
      <CodeCloud seed={16} y={0.1} color="#fff0cf" className="top-[40%] left-[-18%] w-[84vw] md:left-[-4%] md:w-[38vw]" />
      <CodeCloud seed={17} y={-0.15} color="#fffaf0" className="top-[54%] right-[-34%] w-[96vw] md:right-[-6%] md:w-[42vw]" />
    </div>
    <div id="about" className="wrap scroll-mt-8">
      <div data-scene="center">
        <h2 data-x={0.12} className="section-title">
          {about.title}
        </h2>
      </div>
      <div
        data-scene="center"
        className="mt-10 grid gap-x-16 gap-y-14 md:mt-20 md:grid-cols-[7fr_5fr]"
      >
        <div
          data-y={0.04}
          data-wide=""
          className="max-w-[58ch] space-y-5 text-xl"
        >
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl data-y={-0.08} data-wide="" className="space-y-5">
          {about.skills.map((skill) => (
            <div key={skill.name}>
              <dt className="font-display text-2xl leading-tight font-extrabold">
                {skill.name}
              </dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-20 md:mt-32">
        <h3 className="text-5xl">{about.educationTitle}</h3>
        <ul className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.education.map((item) => (
            <li key={item.course}>
              <p className="font-semibold">{item.course}</p>
              <p>{item.school}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8">{about.languages}</p>
      </div>
    </div>
  </section>
);

/** Morning over the same servers, with the code wire in the foreground. */
const Contact = ({ contact }: { contact: Content["contact"] }) => (
  <footer
    id="contact"
    data-scene="end"
    className="sky-morning relative isolate flex min-h-[max(100svh,46rem)] flex-col overflow-clip text-ground"
  >
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <PixelDisc y={0.5} color="#fff6da" className="top-[24%] left-[52%] size-[min(56vw,24rem)]" />
      <CodeCloud seed={18} y={0.4} color="#ffffff" className="top-[5%] right-[-16%] w-[60vw] md:right-[3%] md:w-[24vw]" />
      <Racks seed={7} y={-0.1} color="#a9cfc3" lights="#d6ebe0" amplitude={210} className="top-[50%] h-[60%]" />
      <Racks seed={21} y={-0.2} color="#6fa99c" lights="#b9dccb" amplitude={170} className="top-[59%] h-[60%]" />
      <Racks seed={90} y={-0.3} color="#35706d" lights="#8cc3ae" amplitude={120} className="top-[69%] h-[60%]" />
      <CodeWire className="bottom-[27%] h-40 md:bottom-[17%] md:h-56" y={-0.4} />
      <Racks seed={33} y={-0.4} color={GROUND} amplitude={40} className="top-[72%] h-[80%] md:top-[80%]" />
    </div>
    <div className="wrap pt-24 md:pt-32">
      <h2 className="section-title">{contact.title}</h2>
      <p className="mt-5 text-xl">{contact.text}</p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-4 block w-fit font-display text-[clamp(1.5rem,8.4vw,5.5rem)] leading-tight font-extrabold underline decoration-3 underline-offset-8 hover:decoration-6"
      >
        {profile.email}
      </a>
    </div>
    <div className="wrap mt-auto flex flex-wrap items-center gap-x-7 pt-80 pb-8 text-pale">
      <CopyEmail label={contact.copy} copiedLabel={contact.copied} />
      <a href={profile.linkedin} className="text-link">
        LinkedIn
      </a>
      <a href={profile.github} className="text-link">
        GitHub
      </a>
      <a href={profile.source} className="text-link">
        {contact.source}
      </a>
    </div>
  </footer>
);

export default function Site({ content }: { content: Content }) {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 focus:bg-sun focus:p-3 focus:text-ground"
      >
        {content.skip}
      </a>
      <Header content={content} />
      <main>
        <Hero hero={content.hero} />
        <Work work={content.work} />
        <Projects projects={content.projects} mobile={content.mobile} />
        <About about={content.about} />
      </main>
      <Contact contact={content.contact} />
      <Parallax />
    </>
  );
}

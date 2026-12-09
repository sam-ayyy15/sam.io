import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { MdArrowBack, MdArrowOutward } from "react-icons/md";
import { FaGithub } from "react-icons/fa6";
import Cursor from "../components/Cursor";
import PipelineDiagram from "../components/PipelineDiagram";
import PipelineDeepDive from "./PipelineDeepDive";
import { initReveal, initScrollProgress } from "../components/utils/reveal";
import {
  architecture,
  decisions,
  facts,
  hazards,
  intents,
  LIVE,
  pages,
  REPO,
  roles,
  stack,
  stages,
  team,
  tools,
  webArchitecture,
  webRoles,
} from "./content";
import "./skywatch.css";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

const ext = { target: "_blank", rel: "noreferrer", "data-cursor": "disable" } as const;

const SectionHead = ({ n, label }: { n: string; label: string }) => (
  <div className="sw-label" data-reveal>
    <span>{n}</span> {label}
  </div>
);

const SkyWatchPage = () => {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // index.css locks page scrolling (body overflow: hidden) for the home page's
    // loading screen, which unlocks it when it finishes. This page has no loader,
    // so unlock it straight away, or the wheel and touch can't scroll.
    document.body.style.overflowY = "auto";

    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.1,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });
    const killProgress = progressRef.current ? initScrollProgress(progressRef.current) : undefined;

    // Anchor links inside the page scroll through the smoother.
    const onAnchor = (e: Event) => {
      const id = (e.currentTarget as HTMLAnchorElement).getAttribute("href");
      if (!id || id.length < 2) return;
      e.preventDefault();
      smoother.scrollTo(id, true, "top 80px");
    };
    const anchors = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
    anchors.forEach((a) => a.addEventListener("click", onAnchor));

    // Run the diagram's flow and the marquee only while they are on screen.
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => en.target.classList.toggle("is-live", en.isIntersecting)),
      { rootMargin: "100px 0px" },
    );
    document
      .querySelectorAll(".sw .pipeline, .sw-marquee, .swp-arch")
      .forEach((el) => io.observe(el));

    const mm = gsap.matchMedia();
    let split: SplitText | undefined;

    document.fonts?.ready.then(() => {
      initReveal();

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          wide: "(min-width: 1025px)",
        },
        (ctx) => {
          const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
          if (!motion) return;
          // Hero: the name builds in letter by letter, then the rest follows.
          split = new SplitText(".sw-title", {
            type: "lines,words,chars",
            linesClass: "sw-line",
            charsClass: "sw-char",
          });
          const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
          intro
            .from(".sw-eyebrow", { autoAlpha: 0, y: 20, duration: 0.6 })
            .from(
              split.chars,
              { yPercent: 110, rotate: 8, duration: 0.9, stagger: 0.035, ease: "power4.out" },
              "-=0.3",
            )
            .from(
              [".sw-lead", ".sw-cta", ".sw-facts li"],
              { autoAlpha: 0, y: 30, duration: 0.8, stagger: 0.08 },
              "-=0.55",
            )
            .from(".sw-shot", { autoAlpha: 0, y: 80, duration: 1.1 }, "-=0.7");

          // The screenshot lies back in perspective and stands up as you scroll.
          gsap.fromTo(
            ".sw-shot-frame",
            { rotateX: 24, scale: 0.9 },
            {
              rotateX: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: ".sw-shot", start: "top 95%", end: "top 20%", scrub: true },
            },
          );

          // The record's journey: the rail fills and each stage lights up as it is reached.
          const steps = gsap.utils.toArray<HTMLElement>(".sw-stage");
          // The rail runs across on wide screens and down on narrow ones.
          const axis = wide ? "scaleX" : "scaleY";
          gsap.fromTo(
            ".sw-rail-fill",
            { [axis]: 0 },
            {
              [axis]: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".sw-stages",
                start: "top 75%",
                end: "bottom 55%",
                scrub: true,
                onUpdate: (self) =>
                  steps.forEach((s, i) =>
                    s.classList.toggle("is-on", self.progress >= i / steps.length + 0.02),
                  ),
              },
            },
          );

          return () => split?.revert();
        },
      );

      // Fonts change line heights, so measure the triggers again.
      ScrollTrigger.refresh();
    });

    // The fixed header turns light over the dark section.
    const header = document.querySelector(".sw-header");
    const noir = ScrollTrigger.create({
      trigger: ".sw-noir",
      start: "top 40px",
      end: "bottom 40px",
      toggleClass: { targets: header ?? [], className: "on-noir" },
    });

    return () => {
      anchors.forEach((a) => a.removeEventListener("click", onAnchor));
      io.disconnect();
      noir.kill();
      mm.revert();
      killProgress?.();
      smoother.kill();
    };
  }, []);

  return (
    <div className="sw">
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <Cursor />

      <header className="sw-header">
        <a href="/" className="sw-logo" data-cursor="disable" aria-label="Samay Shetty, home">
          SS<span>.</span>
        </a>
        <nav>
          <a href="/#achievements" className="sw-back" data-cursor="disable">
            <MdArrowBack /> <span>Achievements</span>
          </a>
          <a href={LIVE} {...ext} className="sw-pill">
            Live dashboard <MdArrowOutward />
          </a>
        </nav>
      </header>

      <div className="sw-glow sw-glow-a" aria-hidden="true" />
      <div className="sw-glow sw-glow-b" aria-hidden="true" />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            {/* ── Hero ── */}
            <section className="sw-hero sw-wrap">
              <p className="sw-eyebrow">
                Hackathon project <i /> Team FullMetal Alchemist <i /> 2026
              </p>
              <h1 className="sw-title" aria-label="SkyWatch Bharat">
                SkyWatch <span>Bharat</span>
              </h1>
              <div className="sw-hero-row">
                <p className="sw-lead">
                  A website that shows India's fires, earthquakes, floods, cyclones and air
                  pollution in one place, using free public data, updated three times a day.
                </p>
                <div className="sw-cta">
                  <a href={LIVE} {...ext} className="sw-btn sw-btn-solid">
                    Open the dashboard <MdArrowOutward />
                  </a>
                  <a href={REPO} {...ext} className="sw-btn">
                    <FaGithub /> View code
                  </a>
                </div>
              </div>
              <ul className="sw-facts">
                {facts.map((f) => (
                  <li key={f.label}>
                    <b>{f.value}</b>
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>

              <figure className="sw-shot">
                <div className="sw-shot-frame">
                  <div className="sw-shot-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>sky-watch-bharat.vercel.app</span>
                  </div>
                  <img
                    src="/images/skywatch/overview-dark.webp"
                    alt="SkyWatch Bharat's front page in its dark edition: the day's fire count as the headline, a fire map of India and the latest earthquakes"
                    width={1440}
                    height={900}
                    fetchPriority="high"
                  />
                </div>
              </figure>
            </section>

            {/* ── 01 What it is ── */}
            <section className="sw-section sw-wrap" id="intent">
              <SectionHead n="01" label="Why we built it" />
              <div className="sw-split">
                <h2 data-reveal>
                  One place to see what is happening to India's <span>land and air.</span>
                </h2>
                <p className="sw-body" data-reveal>
                  News about fires, earthquakes, floods and bad air in India is public, but it is
                  spread across five different agencies, each with its own website and format. We
                  wanted one simple page where anyone could see all of it together, for the place
                  they live.
                </p>
              </div>

              <ol className="sw-intents">
                {intents.map((t, i) => (
                  <li key={t.title} data-reveal>
                    <span>0{i + 1}</span>
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                  </li>
                ))}
              </ol>

              <h3 className="sw-h3" data-reveal>
                What you can do with it
              </h3>
              <ol className="sw-hazards sw-hazards-tight">
                {hazards.map((h, i) => (
                  <li key={h.name} data-reveal>
                    <span className="sw-hazard-n">0{i + 1}</span>
                    <h3>{h.name}</h3>
                    <span className="sw-hazard-src">{h.source}</span>
                    <p>{h.what}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* ── 02 How it works ── */}
            <section className="sw-section sw-wrap" id="architecture">
              <SectionHead n="02" label="How it works" />
              <h2 className="sw-h2" data-reveal>
                From five sources <span>to one website.</span>
              </h2>
              <div className="sw-arch">
                <div className="sw-scroll-x" data-reveal>
                  <PipelineDiagram diagram={architecture} className="sw-diagram" />
                </div>
                <p className="sw-swipe" aria-hidden="true">
                  Swipe to see the whole diagram →
                </p>
                <ul className="sw-roles">
                  {roles.map((r) => (
                    <li key={r.lead} data-reveal>
                      <strong>{r.lead}</strong> {r.rest}
                    </li>
                  ))}
                </ul>
              </div>

              <h3 className="sw-h3" data-reveal>
                What happens to each piece of data
              </h3>
              <div className="sw-stages">
                <div className="sw-rail" aria-hidden="true">
                  <div className="sw-rail-fill" />
                </div>
                <ol>
                  {stages.map((s, i) => (
                    <li className="sw-stage" key={s.name}>
                      <span className="sw-stage-dot" aria-hidden="true">
                        {i + 1}
                      </span>
                      <h4>{s.name}</h4>
                      <p>{s.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* ── 03 The data pipeline (technical) ── */}
            <PipelineDeepDive />

            {/* ── 04 Design choices (dark) ── */}
            <section className="sw-noir" id="choices">
              <div className="sw-marquee" aria-hidden="true">
                <div className="sw-marquee-row">
                  {[0, 1].map((k) => (
                    <div className="sw-marquee-track" key={k}>
                      {stack.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="sw-wrap">
                <SectionHead n="04" label="Design choices" />
                <h2 className="sw-h2" data-reveal>
                  Built so people <span>can trust it.</span>
                </h2>
                <div className="sw-decisions">
                  {decisions.map((d, i) => (
                    <article className="sw-decision" key={d.title} data-reveal>
                      <span className="sw-decision-n">0{i + 1}</span>
                      <h3>{d.title}</h3>
                      <p>{d.body}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* ── 05 The website ── */}
            <section className="sw-section sw-wrap" id="website">
              <SectionHead n="05" label="The website" />
              <h2 className="sw-h2" data-reveal>
                How the website <span>fits together.</span>
              </h2>
              <div className="sw-arch">
                <div className="sw-scroll-x" data-reveal>
                  <PipelineDiagram diagram={webArchitecture} className="sw-diagram" />
                </div>
                <p className="sw-swipe" aria-hidden="true">
                  Swipe to see the whole diagram →
                </p>
                <ul className="sw-roles">
                  {webRoles.map((r) => (
                    <li key={r.lead} data-reveal>
                      <strong>{r.lead}</strong> {r.rest}
                    </li>
                  ))}
                </ul>
              </div>

              <h3 className="sw-h3" data-reveal>
                Page by page
              </h3>
              <div className="sw-pages">
                {pages.map((pg) => (
                  <article className="sw-page" key={pg.title} data-reveal>
                    <a
                      href={`${LIVE}${pg.route}`}
                      {...ext}
                      className="sw-page-img"
                      aria-label={`Open the ${pg.title} page`}
                    >
                      <img
                        src={pg.image}
                        alt={`The ${pg.title} page of SkyWatch Bharat`}
                        width={1440}
                        height={900}
                        loading="lazy"
                      />
                    </a>
                    <div className="sw-page-text">
                      <span className="sw-page-n">{pg.label}</span>
                      <h3>{pg.title}</h3>
                      <p>{pg.text}</p>
                      <p className="sw-page-built">Made with {pg.tools}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* ── 06 Tools ── */}
            <section className="sw-section sw-wrap" id="tools">
              <SectionHead n="06" label="Tools used" />
              <h2 className="sw-h2" data-reveal>
                What it's <span>built with.</span>
              </h2>
              <div className="sw-tools">
                {tools.map((g) => (
                  <div className="sw-tools-group" key={g.group} data-reveal>
                    <h3>{g.group}</h3>
                    <ul>
                      {g.items.map((t) => (
                        <li key={t.name}>
                          <b>{t.name}</b>
                          <span>{t.use}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* ── End ── */}
            <section className="sw-section sw-wrap sw-end">
              <p className="sw-team" data-reveal>
                Built at a hackathon by <b>Team FullMetal Alchemist</b>: {team.join(", ")}.
              </p>
              <h2 data-reveal>
                See it <span>live.</span>
              </h2>
              <div className="sw-cta" data-reveal>
                <a href={LIVE} {...ext} className="sw-btn sw-btn-solid">
                  Open the dashboard <MdArrowOutward />
                </a>
                <a href={REPO} {...ext} className="sw-btn">
                  <FaGithub /> View code
                </a>
              </div>
            </section>

            <footer className="sw-footer sw-wrap">
              <a href="/#achievements" className="sw-back" data-cursor="disable">
                <MdArrowBack /> Back to achievements
              </a>
              <p>
                Data in the screenshots: NASA FIRMS, USGS, NASA EONET, GDACS and OpenAQ. Base map ©
                OpenStreetMap contributors.
              </p>
              <p>
                Designed and developed by <span>Samay Shetty</span> · 2026
              </p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
};

export default SkyWatchPage;

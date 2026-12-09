import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { smoother } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  smoother.paused(false);
  document.getElementsByTagName("main")[0].classList.add("main-active");

  // Arriving with a section in the URL (e.g. "Achievements" on the SkyWatch
  // page links to /#achievements): the loader kept the page at the top, so glide there.
  const hash = window.location.hash;
  let target: Element | null = null;
  try {
    target = hash.length > 1 ? document.querySelector(hash) : null;
  } catch {
    target = null;
  }
  if (target) window.setTimeout(() => smoother.scrollTo(target, true, "top 120px"), 450);

  const landingText = new SplitText(
    [".landing-info h3", ".landing-intro h2", ".landing-intro h1"],
    {
      type: "chars,lines",
      linesClass: "split-line",
    }
  );
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  // One fixed role (no rotating Engineer/Analyst/Scientist), then the
  // tagline and call-to-action buttons fade up after it.
  gsap.fromTo(
    [".landing-role", ".landing-tagline", ".landing-cta"],
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 1.1,
      ease: "power2.out",
      y: 0,
      stagger: 0.12,
      delay: 0.7,
    }
  );
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );
}

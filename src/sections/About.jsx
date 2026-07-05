import Section from "@/components/Section/Section.jsx";
import Reveal from "@/components/Reveal/Reveal.jsx";

export default function About() {
  return (
    <Section id="about" tick="y1" ariaLabelledBy="about-heading">
      <Reveal>
        <p className="eyebrow">About</p>
        <h2 id="about-heading" style={{ marginTop: "var(--space-4)" }}>
          Math first, code second
        </h2>
        <p style={{ maxWidth: "var(--measure)", marginTop: "var(--space-4)" }}>
          I came into data through math, not code. I had a math education degree before I
          ever wrote a line of SQL, and I still think that way: look for the pattern first,
          then find the tool that proves it. Four plus years in, I've mostly worked the
          unglamorous middle of the data stack, migrating live reporting systems, cleaning up
          governance nobody wants to own, catching fraud before it becomes a write off,
          because that's where trust in the numbers is actually won or lost.
        </p>
      </Reveal>
    </Section>
  );
}

import Section from "@/components/Section/Section.jsx";
import Reveal from "@/components/Reveal/Reveal.jsx";

export default function Contact() {
  return (
    <Section id="contact" tick="y0" ariaLabelledBy="contact-heading">
      <Reveal>
        <p className="eyebrow">Contact</p>
        <h2 id="contact-heading" style={{ maxWidth: "16ch", marginTop: "var(--space-4)" }}>
          Have a data or reporting problem worth solving?
        </h2>
        <p style={{ maxWidth: "var(--measure)", marginTop: "var(--space-4)" }}>
          Email me and I'll get back to you.
        </p>
        <p style={{ marginTop: "var(--space-6)" }}>
          <a className="button" href="mailto:janricmalate@gmail.com">
            janricmalate@gmail.com
          </a>
        </p>
        <p className="mono" style={{ marginTop: "var(--space-6)", color: "var(--graphite)" }}>
          <a href="https://linkedin.com/in/janricmalate" target="_blank" rel="noreferrer">
            linkedin.com/in/janricmalate
          </a>{" "}
          ·{" "}
          <a href="https://github.com/janmaa" target="_blank" rel="noreferrer">
            github.com/janmaa
          </a>
        </p>
      </Reveal>
    </Section>
  );
}

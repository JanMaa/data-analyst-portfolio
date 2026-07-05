import Section from "@/components/Section/Section.jsx";
import Reveal from "@/components/Reveal/Reveal.jsx";

const beliefs = [
  "I treat a migration or a rebuild as a trust problem first and a technical problem second. The numbers have to match before and after, or nothing downstream can rely on them.",
  "Governance isn't paperwork bolted on after the fact. Data dictionaries, catalogs, and QA checks are part of building the report, not a task you get to later.",
  "A dashboard is only as good as the decision it changes. I'd rather ship one Tableau view a stakeholder actually opens than five that get ignored.",
  "More and more, the fastest path to a clean dataset runs through automation rather than more manual cleanup. I bring in AI or ETL pipelines where they remove grunt work, not where they just add a black box.",
];

export default function Approach() {
  return (
    <Section id="approach" tick="y3" ariaLabelledBy="approach-heading">
      <Reveal>
        <p className="eyebrow">How I work</p>
        <h2 id="approach-heading" style={{ marginTop: "var(--space-4)" }}>
          A few concrete beliefs
        </h2>
        <ol style={{ marginTop: "var(--space-8)", paddingLeft: 0, listStyle: "none" }}>
          {beliefs.map((belief, i) => (
            <li
              key={belief}
              className="mono"
              style={{
                display: "grid",
                gridTemplateColumns: "3ch 1fr",
                gap: "var(--space-4)",
                maxWidth: "var(--measure)",
                marginTop: i === 0 ? 0 : "var(--space-6)",
                paddingTop: i === 0 ? 0 : "var(--space-6)",
                borderTop: i === 0 ? "none" : "var(--hairline)",
                color: "var(--graphite)",
              }}
            >
              <span aria-hidden="true">0{i + 1}</span>
              <span style={{ fontFamily: "var(--font-body)", color: "var(--ink)" }}>
                {belief}
              </span>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}

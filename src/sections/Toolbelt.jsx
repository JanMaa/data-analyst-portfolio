import Section from "@/components/Section/Section.jsx";
import Reveal from "@/components/Reveal/Reveal.jsx";

const groups = [
  {
    label: "Daily",
    tools: ["SQL", "Python (Pandas)", "Tableau", "Power BI", "Data validation and QA"],
  },
  {
    label: "Comfortable",
    tools: [
      "Looker",
      "Metabase",
      "R",
      "DuckDB",
      "BigQuery",
      "Snowflake",
      "ETL and data migration",
      "Data cataloging and data dictionaries",
    ],
  },
];

export default function Toolbelt() {
  return (
    <Section id="toolbelt" tick="y2" ariaLabelledBy="toolbelt-heading">
      <Reveal>
        <p className="eyebrow">Toolbelt</p>
        <h2 id="toolbelt-heading" style={{ marginTop: "var(--space-4)" }}>
          Grouped by real fluency
        </h2>
        <div
          style={{
            marginTop: "var(--space-8)",
            display: "grid",
            gap: "var(--space-8)",
            maxWidth: "var(--measure)",
          }}
        >
          {groups.map((group) => (
            <div key={group.label}>
              <p className="eyebrow">{group.label}</p>
              <p style={{ marginTop: "var(--space-2)" }}>{group.tools.join(", ")}.</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

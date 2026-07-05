import Section from "@/components/Section/Section.jsx";
import Reveal from "@/components/Reveal/Reveal.jsx";
import CaseStudy from "@/components/CaseStudy/CaseStudy.jsx";
import AnnotatedLineChart from "@/components/AnnotatedLineChart/AnnotatedLineChart.jsx";
import AnnotatedBarChart from "@/components/AnnotatedBarChart/AnnotatedBarChart.jsx";
import BeforeAfterChart from "@/components/BeforeAfterChart/BeforeAfterChart.jsx";

// PLACEHOLDER DATA: the endpoint (800+ reports, Feb to Oct 2025) is real, from the
// resume. The month by month ramp shape below is illustrative, standing in until
// the real pace or QA numbers land in docs/CONTENT.md. Replace before shipping.
const migrationData = [
  { label: "Feb", value: 35 },
  { label: "Mar", value: 110 },
  { label: "Apr", value: 215 },
  { label: "May", value: 340 },
  { label: "Jun", value: 470 },
  { label: "Jul", value: 590 },
  { label: "Aug", value: 700 },
  { label: "Sep", value: 780 },
  { label: "Oct", value: 820 },
];

// PLACEHOLDER DATA: no real segment numbers exist yet in docs/CONTENT.md, the
// resume only states this qualitatively. These figures are entirely illustrative,
// shown with an on-chart disclaimer until real numbers replace them.
const segmentData = [
  { label: "Unscored list", value: 4 },
  { label: "Standard segment", value: 9 },
  { label: "Flagged high potential", value: 21 },
];

// PLACEHOLDER DATA: same as above, no real before/after figures exist yet.
const fraudBefore = { label: "Manual review", value: 5 };
const fraudAfter = { label: "With Looker dashboards", value: 2 };

export default function SelectedWork() {
  return (
    <Section id="work" tick="y4" ariaLabelledBy="work-heading">
      <Reveal>
        <p className="eyebrow">Selected work</p>
        <h2 id="work-heading" style={{ marginTop: "var(--space-4)" }}>
          Case studies
        </h2>
      </Reveal>

      <CaseStudy
        id="case-ascendion"
        title="Migrating 800+ Reports Without Breaking a Single Number"
        meta="Data Analyst · Ascendion · Feb 2025 to Oct 2025"
        problem="An enterprise platform migration put hundreds of live reports and dashboards that leadership depended on daily at risk. The job wasn't building something new, it was moving 800+ existing reports to a new system without anyone downstream noticing a discrepancy."
        approach="Repointed SQL based reports from simple queries to complex reporting logic on the new source system, built data dictionaries and data catalogs, and wrote automated data quality checks to keep the migration auditable. Ran unit testing and QA on every repointed report before it was signed off for deployment."
        chart={
          <AnnotatedLineChart
            data={migrationData}
            yTicks={[0, 400, 800]}
            annotationIndex={migrationData.length - 1}
            annotationLabel="800+ reports, zero broken numbers"
          />
        }
        chartLabel="Line chart: cumulative reports migrated from February to October 2025, reaching 800 plus"
        outcomeStat="800+ reports migrated"
        outcomeDetail="dashboards and data dumps included, with full data accuracy and reporting continuity preserved."
      />

      <CaseStudy
        id="case-comtech"
        title="Turning Scattered Campaign Data Into Customers Worth Keeping"
        meta="Data Governance Analyst · Comtech Global Solutions · Mar 2023 to Jan 2025"
        problem="Customer and campaign data was scattered and inconsistent across sources, which made it hard to tell which customers were actually worth retaining and which campaigns were working."
        approach="Consolidated, cleaned, and transformed customer and campaign datasets, ran ETL to support marketing, retention, and segmentation analysis, and built and QA tested Tableau dashboards for executive reporting. Translated demographic and campaign insights into targeted recommendations."
        chart={
          <AnnotatedBarChart
            data={segmentData}
            yTicks={[0, 10, 20]}
            yFormat={(d) => `${d}%`}
            annotationIndex={segmentData.length - 1}
            annotationLabel="flagged segment"
          />
        }
        chartLabel="Bar chart: campaign response rate by customer segment, illustrative figures"
        chartNote="Chart figures are illustrative, standing in until real segment numbers are confirmed."
        outcomeStat="Surfaced high potential customers"
        outcomeDetail="translating demographic and campaign insights into targeted recommendations that strengthened retention."
      />

      <CaseStudy
        id="case-ubiquity"
        title="Catching Fraud Before It Reaches Onboarding"
        meta="Risk Operations Analyst · Ubiquity Global Services · Jul 2022 to Feb 2023"
        problem="New customer accounts needed identity verification and fraud or compliance review at a volume where manual pattern spotting alone wasn't reliable."
        approach="Reviewed new customer accounts against fraud indicators and compliance standards, built Looker dashboards to monitor fraudulent applications and suspicious financial activity, and partnered with cross functional teams to refine detection workflows."
        chart={
          <BeforeAfterChart
            before={fraudBefore}
            after={fraudAfter}
            yTicks={[0, 3, 6]}
            yFormat={(d) => `${d}d`}
            unit=" days"
            annotationLabel="time to flag a suspicious account"
          />
        }
        chartLabel="Before and after chart: days to flag a suspicious account, illustrative figures"
        chartNote="Chart figures are illustrative, standing in until real before and after numbers are confirmed."
        outcomeStat="Improved fraud detection workflows"
        outcomeDetail="monitoring fraudulent applications and suspicious activity in partnership with cross functional teams."
      />
    </Section>
  );
}

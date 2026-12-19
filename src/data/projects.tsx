import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ReactNode } from "react";
const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
// Brand chips rendered via MaskIcon so each one inherits the dock's currentColor.
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/skills/${file}.svg`} title={title} />,
});
// Text chips for tools without a usable glyph.
const text = (title: string, mark: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[10px] font-bold leading-none">{mark}</span>,
});
const PROJECT_SKILLS = {
  snowflake: brand("Snowflake", "snowflake"),
  nifi: brand("Apache NiFi / OpenFlow", "nifi"),
  kafka: brand("Apache Kafka", "kafka"),
  spark: brand("Spark Structured Streaming", "spark"),
  airflow: brand("Apache Airflow", "airflow"),
  python: brand("Python", "python"),
  dbt: brand("dbt", "dbt"),
  aws: brand("AWS (S3, Athena, Redshift)", "aws"),
  databricks: brand("Databricks", "databricks"),
  docker: brand("Docker", "docker"),
  kubernetes: brand("Kubernetes", "kubernetes"),
  tableau: brand("Tableau", "tableau"),
  sql: text("SQL", "SQL"),
  sqlServer: text("SQL Server + Change Tracking", "MSSQL"),
  oracle: text("Oracle", "ORA"),
  azure: text("Azure Private Link", "Az"),
  spcs: text("Snowpark Container Services", "SPCS"),
  rbac: text("Snowflake RBAC + key-pair auth", "RBAC"),
  iseries: text("Jack Henry SilverLake (iSeries)", "JH"),
  fhir: text("HL7 / FHIR", "FHIR"),
  epic: text("Epic + Cerner EHR", "EHR"),
  hipaa: text("HIPAA controls", "HIPAA"),
  talend: text("Talend", "TLD"),
  powerbi: text("Power BI", "PBI"),
  coalesce: text("Coalesce", "CO"),
  cortexCode: text("Snowflake Cortex Code", "CoCo"),
  githubActions: text("GitHub Actions CI/CD", "GHA"),
  governance: text("Governance tests + promotion gate", "GOV"),
  eagle: text("Eagle PACE", "PACE"),
  masking: text("Dynamic + tag-based masking, row access policies", "MASK"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const Diagram = ({ id, alt }: { id: string; alt: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={`${BASE_PATH}/${id}/architecture.png`}
    alt={alt}
    className="w-full rounded-lg border border-border my-6"
  />
);

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <>
    <TypographyH3 className="my-4 mt-8">{title}</TypographyH3>
    <p className="font-mono mb-2">{children}</p>
  </>
);

const projects: Project[] = [
  {
    id: "union-pacific",
    category: "Freight rail · Coalesce to dbt",
    title: "Coalesce to dbt Modernization",
    src: `${BASE_PATH}/union-pacific/architecture.png`,
    screenshots: ["architecture.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.coalesce,
        PROJECT_SKILLS.cortexCode,
        PROJECT_SKILLS.dbt,
        PROJECT_SKILLS.sql,
      ],
      backend: [
        PROJECT_SKILLS.snowflake,
        PROJECT_SKILLS.githubActions,
        PROJECT_SKILLS.governance,
      ],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Setting the path to move close to 1,000 data products from Coalesce
            to dbt, with AI doing the heavy lifting and tests guarding every
            step.
          </TypographyP>
          <TypographyP className="font-mono ">
            Built for Union Pacific Railroad, a Class I freight railroad running
            32,889 route miles across 23 states. I architect the proof of
            concept for moving its transformation layer, millions of lines of
            code, from Coalesce to dbt on Snowflake. It starts with the
            real-time train velocity pipeline behind the dispatch network
            display.
          </TypographyP>
          <Diagram id="union-pacific" alt="Coalesce to dbt modernization architecture" />
          <Section title="Parity first">
            Union Pacific reviewers accepted the dbt rebuild&apos;s logic and
            parity: 5,276 of 5,276 train headers matched, a 106M-row mileage
            table matched production exactly, and 6 tables landed within 0.52%
            of production.
          </Section>
          <Section title="AI-assisted engineering">
            I build Snowflake Cortex Code skills that turn a modeler&apos;s
            handover into a dbt project in Union Pacific&apos;s standard, with
            28 guardrails drawn from real build errors. Handover runs through
            GitHub and is merged into the client&apos;s central skills
            repository. A data product built this way matched all 17,846 trains
            in development.
          </Section>
          <Section title="Governance as code">
            Union Pacific&apos;s 24-rule data product governance standard now
            runs as automated dbt tests and a promotion gate. It caught a real
            time zone bug before release. The suite runs 67 tests with zero
            failures.
          </Section>
          <Section title="Simpler pipelines, honest decisions">
            An incremental redesign cut load code from 252 to 70 lines and
            macros from 739 to 29, with zero hash differences. I also wrote the
            dbt vs. Coalesce architecture decision record on one rule: every
            claim is tested or sourced.
          </Section>
        </div>
      );
    },
  },
  {
    id: "victory-capital",
    category: "Asset management · Governance",
    title: "Investment Data Platform",
    src: `${BASE_PATH}/victory-capital/architecture.png`,
    screenshots: ["architecture.png"],
    skills: {
      frontend: [PROJECT_SKILLS.eagle, PROJECT_SKILLS.aws, PROJECT_SKILLS.sql],
      backend: [
        PROJECT_SKILLS.snowflake,
        PROJECT_SKILLS.rbac,
        PROJECT_SKILLS.masking,
      ],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            One governed platform for investment data, where every feed and
            every user sees only what they should.
          </TypographyP>
          <TypographyP className="font-mono ">
            Built for Victory Capital (NASDAQ: VCTR): consolidating a legacy
            Eagle PACE investment management system and a separate AWS
            analytics environment onto a single Snowflake platform. I built the
            production Bronze layer and led canonical data model design across
            six domains.
          </TypographyP>
          <Diagram id="victory-capital" alt="Investment data platform architecture" />
          <Section title="Access model">
            A four-tier RBAC model separating system, functional, access and
            service roles, adopted as the governing security architecture for
            the program.
          </Section>
          <Section title="Least-privilege feeds">
            Nine service identities, one per custodian and vendor feed, each
            using RSA key pairs, so a compromised vendor credential can&apos;t
            reach unrelated data.
          </Section>
          <Section title="Data protection">
            Dynamic masking, tag-based masking that covers future columns
            automatically, and row access policies, mapped to GLBA, SEC and
            state privacy rules.
          </Section>
        </div>
      );
    },
  },
  {
    id: "pec",
    category: "Energy · Smart meters",
    title: "Smart Meter Data Platform",
    src: `${BASE_PATH}/pec/architecture.png`,
    screenshots: ["architecture.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.nifi,
        PROJECT_SKILLS.sqlServer,
        PROJECT_SKILLS.oracle,
        PROJECT_SKILLS.sql,
      ],
      backend: [
        PROJECT_SKILLS.snowflake,
        PROJECT_SKILLS.spcs,
        PROJECT_SKILLS.azure,
        PROJECT_SKILLS.rbac,
      ],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            ~150 million smart meter records a day, from on-prem SQL Server into
            Snowflake in minutes, not hours.
          </TypographyP>
          <TypographyP className="font-mono ">
            Built for Pedernales Electric Cooperative, the largest distribution
            electric cooperative in the U.S., serving 300,000+ members across 24
            counties in Central Texas. The platform ingests Aclara AMI smart
            meter data (meter reads, interval headers, blink events) into a
            Snowflake medallion architecture for operations and outage analytics.
          </TypographyP>
          <Diagram id="pec" alt="PEC smart meter pipeline architecture" />
          <Section title="Ingestion & CDC">
            Incremental and full-snapshot NiFi/OpenFlow pipelines move data from
            SQL Server and Oracle sources into Snowflake&apos;s Bronze layer.
            Change Data Capture through SQL Server Change Tracking keeps it
            synchronized in near real time, cutting latency from hours to
            minutes.
          </Section>
          <Section title="Private networking">
            Azure Private Link (inbound and outbound) connects Snowflake SPCS to
            on-prem SQL Server, with Snowflake Network Rules and External Access
            Integrations for outbound calls. The implementation guide I wrote was
            adopted as PEC&apos;s reference architecture for Azure network
            design.
          </Section>
          <Section title="Security & reliability">
            A Snowflake RBAC hierarchy of access, functional and service roles,
            with RSA key-pair service accounts for passwordless pipeline access.
            I also resolved Snowpipe Streaming issues (timestamp formats, type
            errors, duplicate records) and warehouse auto-suspend conflicts that
            were stalling the CDC pipeline.
          </Section>
          <Section title="Analytics">
            Event Blinks KPI views turn raw AMI events (outages, voltage
            anomalies, tamper alerts, blinks) into metrics utility operations
            teams use.
          </Section>
        </div>
      );
    },
  },
  {
    id: "southside",
    category: "Banking · Core modernization",
    title: "Core Banking Data Platform",
    src: `${BASE_PATH}/southside/architecture.png`,
    screenshots: ["architecture.png"],
    skills: {
      frontend: [PROJECT_SKILLS.iseries, PROJECT_SKILLS.sql, PROJECT_SKILLS.dbt],
      backend: [PROJECT_SKILLS.snowflake, PROJECT_SKILLS.rbac],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Taking a legacy iSeries core banking system to a cloud-native
            Snowflake warehouse.
          </TypographyP>
          <TypographyP className="font-mono ">
            Built for Southside Bank (NYSE: SBSI), a Texas community bank with
            $8.5B in assets and 55 branches. This is the bank&apos;s first
            structured data platform for core banking analytics, built on Jack
            Henry SilverLake data.
          </TypographyP>
          <Diagram id="southside" alt="Southside Bank medallion architecture" />
          <Section title="Ingestion">
            A Snowflake pipeline loads SilverLake CSV extracts, including loan
            and FTP detail files, with custom file formats that handle malformed
            headers, empty column names and null fields.
          </Section>
          <Section title="Medallion architecture">
            Bronze, Silver and Gold layers with staging, intermediate and mart
            models that support transformation, regulatory reporting and
            business intelligence across the bank&apos;s portfolio.
          </Section>
        </div>
      );
    },
  },
  {
    id: "healthcare",
    category: "Healthcare · Interoperability",
    title: "Clinical Data Lake",
    src: `${BASE_PATH}/healthcare/architecture.png`,
    screenshots: ["architecture.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.epic,
        PROJECT_SKILLS.fhir,
        PROJECT_SKILLS.nifi,
        PROJECT_SKILLS.airflow,
        PROJECT_SKILLS.kafka,
      ],
      backend: [
        PROJECT_SKILLS.aws,
        PROJECT_SKILLS.databricks,
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.hipaa,
        PROJECT_SKILLS.powerbi,
      ],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            HIPAA-compliant pipelines that bring Epic and Cerner data together
            for clinical researchers.
          </TypographyP>
          <TypographyP className="font-mono ">
            A data lake on AWS S3 and Athena that made clinical data 40% more
            accessible to researchers, fed by NiFi and Airflow ETL from multiple
            EHR systems at 99.9% data accuracy.
          </TypographyP>
          <Diagram id="healthcare" alt="Clinical data lake architecture" />
          <Section title="Interoperability">
            HL7 and FHIR standards for health information exchange cut data
            integration time by 30%. Secure Flask REST APIs connect third-party
            healthcare applications.
          </Section>
          <Section title="Performance">
            A Bronze/Silver/Gold model on columnar Parquet sped up dashboards by
            50%. A Hadoop-based warehouse consolidated 5 sources and processed
            data 60% faster. Redshift distribution and sort keys feed Power BI
            dashboards for administrators and clinicians.
          </Section>
          <Section title="Quality & governance">
            Automated Python data quality checks reduced manual cleansing by
            75%. Governance policies keep every system HIPAA-compliant.
          </Section>
        </div>
      );
    },
  },
  {
    id: "fraud",
    category: "Financial services · Streaming",
    title: "Real-Time Fraud Detection",
    src: `${BASE_PATH}/fraud/architecture.png`,
    screenshots: ["architecture.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.kafka,
        PROJECT_SKILLS.spark,
        PROJECT_SKILLS.nifi,
        PROJECT_SKILLS.talend,
      ],
      backend: [
        PROJECT_SKILLS.snowflake,
        PROJECT_SKILLS.docker,
        PROJECT_SKILLS.kubernetes,
        PROJECT_SKILLS.tableau,
      ],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Catching fraudulent transactions as they stream, not in tomorrow&apos;s
            batch.
          </TypographyP>
          <TypographyP className="font-mono ">
            Built at Infosys for banking clients: real-time fraud detection on
            Apache Kafka and Spark Structured Streaming, with containerized
            services on Docker and Kubernetes.
          </TypographyP>
          <Diagram id="fraud" alt="Real-time fraud detection architecture" />
          <Section title="Pipelines & warehouse">
            NiFi and Talend ETL integrated financial data for analysis and
            regulatory reporting. Snowflake improved storage efficiency by 30%,
            and Kimball dimensional modeling improved query performance by 20%.
          </Section>
          <Section title="Models & reporting">
            A/B testing and statistical validation improved predictive accuracy
            for risk models. Tableau dashboards surfaced key financial metrics,
            and encryption and access controls protected sensitive data.
          </Section>
        </div>
      );
    },
  },
];
export default projects;

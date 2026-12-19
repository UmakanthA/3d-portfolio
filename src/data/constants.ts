// order = keycap layout, 6 per row
export enum SkillNames {
  SNOWFLAKE = "snowflake",
  PYTHON = "python",
  SQL = "sql",
  DBT = "dbt",
  KAFKA = "kafka",
  SPARK = "spark",
  AIRFLOW = "airflow",
  NIFI = "nifi",
  AWS = "aws",
  AZURE = "azure",
  GCP = "gcp",
  DATABRICKS = "databricks",
  DOCKER = "docker",
  KUBERNETES = "kubernetes",
  TERRAFORM = "terraform",
  FHIR = "fhir",
  TABLEAU = "tableau",
  GENAI = "genai",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

const s = (
  id: number,
  name: SkillNames,
  label: string,
  shortDescription: string,
  color: string,
  keyboardColor = color
): Skill => ({
  id,
  name,
  label,
  shortDescription,
  color,
  icon: `/assets/logos/skills/${name}.svg`,
  keyboardIcon: `/assets/keyboard/logos/${name}.svg`,
  keyboardColor,
});

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.SNOWFLAKE]: s(1, SkillNames.SNOWFLAKE, "Snowflake",
    "RBAC, masking policies, Snowpipe Streaming, SPCS. SnowPro Core and Gen AI certified ❄️", "#29B5E8"),
  [SkillNames.PYTHON]: s(2, SkillNames.PYTHON, "Python",
    "pipelines, data quality checks, ML, and the glue between everything 🐍", "#3776AB"),
  [SkillNames.SQL]: s(3, SkillNames.SQL, "SQL",
    "T-SQL, PL/SQL, Snowflake SQL. Kimball models and queries that don't time out 📐", "#CC2927"),
  [SkillNames.DBT]: s(4, SkillNames.DBT, "dbt",
    "staging → intermediate → marts, with tests that catch it before the dashboard does 🧱", "#FF694B"),
  [SkillNames.KAFKA]: s(5, SkillNames.KAFKA, "Apache Kafka",
    "real-time streams for fraud detection and clinical data feeds 📡", "#9CA3AF", "#2b2d31"),
  [SkillNames.SPARK]: s(6, SkillNames.SPARK, "Apache Spark",
    "Structured Streaming at scale; batch when it has to be ⚡", "#E25A1C"),
  [SkillNames.AIRFLOW]: s(7, SkillNames.AIRFLOW, "Apache Airflow",
    "DAGs that run on time, retry on failure, and page nobody at 3am 🌬️", "#017CEE"),
  [SkillNames.NIFI]: s(8, SkillNames.NIFI, "NiFi / OpenFlow",
    "~150M smart meter records a day from SQL Server and Oracle into Snowflake 🔌", "#728E9B"),
  [SkillNames.AWS]: s(9, SkillNames.AWS, "AWS",
    "S3, Athena, Redshift, Lambda. HIPAA-compliant data lakes ☁️", "#FF9900", "#ff9208"),
  [SkillNames.AZURE]: s(10, SkillNames.AZURE, "Microsoft Azure",
    "Private Link, inbound and outbound, between Snowflake SPCS and on-prem SQL Server 🔒", "#0078D4"),
  [SkillNames.GCP]: s(11, SkillNames.GCP, "Google Cloud",
    "Dataflow and GKE for healthcare streaming workloads 🌐", "#4285F4", "#008fd5"),
  [SkillNames.DATABRICKS]: s(12, SkillNames.DATABRICKS, "Databricks",
    "large-scale healthcare data processing and analytics 🧮", "#FF3621"),
  [SkillNames.DOCKER]: s(13, SkillNames.DOCKER, "Docker",
    "containerized data services, same image from laptop to prod 🐳", "#2496ED", "#009fe8"),
  [SkillNames.KUBERNETES]: s(14, SkillNames.KUBERNETES, "Kubernetes",
    "orchestrating streaming and ML services that need to stay up ☸️", "#326CE5"),
  [SkillNames.TERRAFORM]: s(15, SkillNames.TERRAFORM, "Terraform",
    "infrastructure as code, so environments match 🏗️", "#844FBA"),
  [SkillNames.FHIR]: s(16, SkillNames.FHIR, "HL7 / FHIR",
    "Epic and Cerner integration, HL7v2 to FHIR, HIPAA end to end 🏥", "#D6452B"),
  [SkillNames.TABLEAU]: s(17, SkillNames.TABLEAU, "Tableau / Power BI",
    "KPI dashboards that operations teams actually open 📊", "#E97627"),
  [SkillNames.GENAI]: s(18, SkillNames.GENAI, "Cortex AI & LLMs",
    "Snowflake Cortex, agent-aware masking, and keeping LLMs inside the access they're allowed 🤖", "#7C5CFF"),
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Sep 2025", end: "Present" }],
    title: "Solutions Architect",
    company: "Squadron Data · San Francisco Bay Area, CA",
    description: [
      "Union Pacific: architecting the path to move close to 1,000 data products from Coalesce to dbt on Snowflake; parity accepted by client reviewers.",
      "Built Cortex Code skills that turn data product handovers into tested dbt builds, with 28 guardrails and governance checks before release.",
      "Victory Capital: consolidated a legacy investment system onto one governed platform, built the production Bronze layer, and designed four-tier RBAC and PII masking.",
      "Pedernales Electric Cooperative: ~150M smart meter records a day into Snowflake, with Azure Private Link adopted as the reference architecture.",
      "Southside Bank: migrated 10 years of Jack Henry SilverLake core banking history to the cloud in under 12 weeks.",
    ],
    skills: [
      SkillNames.SNOWFLAKE,
      SkillNames.NIFI,
      SkillNames.AZURE,
      SkillNames.SQL,
      SkillNames.DBT,
      SkillNames.GENAI,
    ],
  },
  {
    id: 2,
    periods: [{ start: "May 2024", end: "Aug 2025" }],
    title: "Data Engineer (Healthcare & Clinical Data)",
    company: "Freelance · Baltimore, MD",
    description: [
      "Built an AWS S3 + Athena data lake that made clinical data 40% more accessible to researchers.",
      "Integrated Epic and Cerner EHR data with NiFi and Airflow ETL at 99.9% data accuracy.",
      "Implemented HL7 and FHIR exchange, cutting data integration time by 30%.",
      "Redesigned models into a medallion architecture on Parquet, speeding up dashboards by 50%.",
      "Automated data quality checks in Python, reducing manual cleansing by 75%.",
    ],
    skills: [
      SkillNames.AWS,
      SkillNames.FHIR,
      SkillNames.AIRFLOW,
      SkillNames.KAFKA,
      SkillNames.DATABRICKS,
      SkillNames.PYTHON,
    ],
  },
  {
    id: 3,
    periods: [{ start: "Aug 2019", end: "Jul 2022" }],
    title: "Data Engineer (Banking & Financial Services)",
    company: "Infosys · India",
    description: [
      "Built real-time fraud detection on Kafka and Spark Structured Streaming.",
      "Engineered NiFi and Talend ETL pipelines for analysis and regulatory reporting.",
      "Improved storage efficiency 30% with Snowflake and query performance 20% with Kimball modeling.",
      "Ran data services on Docker and Kubernetes, with encryption and access controls for sensitive financial data.",
    ],
    skills: [
      SkillNames.KAFKA,
      SkillNames.SPARK,
      SkillNames.SNOWFLAKE,
      SkillNames.DOCKER,
      SkillNames.KUBERNETES,
      SkillNames.TABLEAU,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};

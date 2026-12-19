const config = {
  title: "Umakanth Ayalasomayajula | Solutions Architect & Data Engineer",
  description: {
    long: "Umakanth (Uma) Ayalasomayajula, a Solutions Architect and Data Engineer building Snowflake and cloud data platforms for energy, banking and healthcare. Work includes a Coalesce to dbt modernization for Union Pacific, investment data governance for Victory Capital, smart meter ingestion for Pedernales Electric Cooperative, core banking modernization for Southside Bank, HIPAA-compliant healthcare data pipelines and real-time fraud detection.",
    short:
      "Portfolio of Uma, a Solutions Architect and Data Engineer building data platforms for energy, banking and healthcare.",
  },
  keywords: [
    "Umakanth Ayalasomayajula",
    "Uma",
    "portfolio",
    "solutions architect",
    "data engineer",
    "Snowflake",
    "Snowflake RBAC",
    "Snowflake Cortex",
    "OpenFlow",
    "Apache NiFi",
    "Apache Kafka",
    "Apache Spark",
    "dbt",
    "CDC",
    "medallion architecture",
    "smart meter data",
    "core banking",
    "HL7",
    "FHIR",
    "HIPAA",
    "Azure Private Link",
    "Coalesce",
    "Cortex Code",
    "Union Pacific",
  ],
  author: "Umakanth Ayalasomayajula",
  // Short name for the big hero heading (the full name is too long for it).
  heroName: "Uma",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "Solutions Architect & Data Engineer",
  email: "aumakanth1997@gmail.com",
  // TODO: change to your own domain (or the Vercel URL) once deployed
  site: "https://umakantha.vercel.app",
  // Put your public resume PDF at public/Umakanth_Ayalasomayajula_Resume.pdf
  resumePath: "/Umakanth_Ayalasomayajula_Resume.pdf",

  // for github stars button
  githubUsername: "UmakanthA",
  githubRepo: "3d-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "",
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/umakanth1997/",
    instagram: "",
    facebook: "",
    github: "https://github.com/UmakanthA",
    medium: "https://medium.com/@aumakanth97",
  },
};
export { config };

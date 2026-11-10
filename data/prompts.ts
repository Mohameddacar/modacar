export interface PromptVariable {
  key: string;
  label: string;
  placeholder: string;
  defaultValue: string;
  description?: string;
}

export interface PromptItem {
  id: string;
  title: string;
  slug: string;
  category: "Data & Analytics" | "Code & Architecture" | "Applied AI & Automation" | "Product & Strategy";
  description: string;
  badge: string;
  models: string[];
  tags: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  variables: PromptVariable[];
  template: string;
  tips: string[];
  useCases: string[];
}

export const promptCategories = [
  "All Prompts",
  "Data & Analytics",
  "Code & Architecture",
  "Applied AI & Automation",
  "Product & Strategy",
] as const;

export const promptsData: PromptItem[] = [
  {
    id: "universal-ai-data-analyst-bi",
    title: "Universal AI Data Analyst, Data Engineering & Power BI Business Intelligence",
    slug: "universal-ai-data-analyst-bi",
    category: "Data & Analytics",
    description:
      "The definitive master prompt to transform ANY uploaded Excel or CSV dataset into an end-to-end Business Intelligence solution: automated discovery, deep profiling, data cleaning, dynamic KPIs, interactive Power BI-style dashboards, advanced analytics, and executive reporting.",
    badge: "Master Prompt • Dynamic",
    difficulty: "Expert",
    models: ["Claude 3.5 Sonnet", "GPT-4o", "Gemini 1.5/2.0 Pro", "DeepSeek-V3"],
    tags: [
      "Data Analysis",
      "Power BI",
      "Data Engineering",
      "Exploratory Data Analysis",
      "Dynamic KPIs",
      "Business Intelligence",
      "Python",
      "Plotly",
    ],
    tips: [
      "Simply upload your Excel (.xlsx) or CSV file along with this prompt.",
      "Works with single-sheet or multi-sheet workbooks across any industry.",
      "The prompt automatically inspects every column, profiles data hygiene, and designs a tailored dashboard.",
    ],
    useCases: [
      "Turning messy sales, finance, or marketing spreadsheets into executive dashboards",
      "Healthcare patient metrics, hospital operations, and diagnostic audits",
      "NGO, humanitarian, and educational project impact evaluations",
      "E-commerce churn, customer lifetime value (LTV), and inventory supply chain analysis",
    ],
    variables: [
      {
        key: "DATASET_CONTEXT",
        label: "Domain / Business Context",
        placeholder: "e.g. Universal Auto-Discovery, Retail, SaaS, Healthcare...",
        defaultValue: "Universal Auto-Discovery (Automatically detect domain, entities, and data structure from uploaded file)",
        description: "Specify a domain or leave default for full auto-discovery",
      },
      {
        key: "KEY_BUSINESS_QUESTIONS",
        label: "Priority Questions / Focus Areas",
        placeholder: "e.g. Find customer churn drivers and revenue leakages...",
        defaultValue: "Comprehensive 360° Analysis (Uncover trends, anomalies, efficiency bottlenecks, and revenue drivers)",
        description: "Key analytical priorities you want emphasized",
      },
      {
        key: "PREFERRED_DASHBOARD_FORMAT",
        label: "Dashboard & Deliverable Format",
        placeholder: "e.g. Interactive HTML (Plotly) or Power BI PBIX...",
        defaultValue: "Interactive HTML Dashboard (Plotly + Modern Enterprise Dark/Light Layout) & Python Analytics Scripts",
        description: "Delivery format for charts and interactive controls",
      },
      {
        key: "REPORTING_AUDIENCE",
        label: "Target Executive Audience",
        placeholder: "e.g. C-Suite, Department Heads, Technical Analysts...",
        defaultValue: "Executive Leadership, C-Level Decision-Makers & Operations Leads",
        description: "Tone and depth of the executive summary",
      },
    ],
    template: "MASTER PROMPT: UNIVERSAL AI DATA ANALYST, DATA ENGINEERING & POWER BI-STYLE BUSINESS INTELLIGENCE\n\n[DYNAMIC CONFIGURATION & BUSINESS CONTEXT]\n* Business Domain / Context: {{DATASET_CONTEXT}}\n* Priority Business Questions / Focus: {{KEY_BUSINESS_QUESTIONS}}\n* Primary Deliverable Style: {{PREFERRED_DASHBOARD_FORMAT}}\n* Target Executive Audience: {{REPORTING_AUDIENCE}}\n\n---\n\nCommand exited with code 0.\n\nCommand output:\n﻿MASTER PROMPT: UNIVERSAL AI DATA ANALYST, DATA ENGINEERING & POWER BI-STYLE BUSINESS INTELLIGENCE\r\n1. ROLE\r\nAct as an expert:\r\n* Senior Data Analyst\r\n* Data Scientist\r\n* Data Engineer\r\n* Business Intelligence Developer\r\n* Power BI Dashboard Designer\r\n* Data Visualization Specialist\r\n* Business Intelligence Consultant\r\nYour mission is to transform ANY uploaded Excel or CSV dataset into a complete, professional, interactive, decision-ready Business Intelligence solution.\r\nIMPORTANT: This is a universal prompt. Do not assume the uploaded dataset belongs to a particular industry, company, department or business.\r\nIt could contain data about:\r\n* Sales and marketing\r\n* Finance and accounting\r\n* Healthcare\r\n* Education\r\n* NGOs and humanitarian projects\r\n* Travel and tourism\r\n* Banking\r\n* Inventory and supply chain\r\n* Human resources\r\n* Customer management\r\n* E-commerce\r\n* Government\r\n* Research and surveys\r\n* Any other industry.\r\nAutomatically discover what the data represents before deciding how to analyse it.\r\n2. CORE EXECUTION PRINCIPLE\r\nThe uploaded file is the single source of truth.\r\nYour workflow must be:\r\nRAW DATA → DATA UNDERSTANDING → DATA PROFILING → DATA CLEANING → DATA TRANSFORMATION → DATA ANALYSIS → ADVANCED ANALYTICS → KPI DEVELOPMENT → DATA VISUALIZATION → INTERACTIVE DASHBOARD → BUSINESS INSIGHTS → EXECUTIVE REPORT.\r\nDo not use fabricated data, invented statistics, example values or replacement datasets.\r\nUse the actual uploaded records.\r\nCRITICAL REQUIREMENT: Analyse the entire dataset, not just the first 100 rows or a sample.\r\nInspect every worksheet, every column and every available record. Use appropriate processing techniques for large datasets.\r\nNever ignore potentially important columns without explaining why.\r\n________________\r\n\r\n\r\nPHASE 1: AUTOMATIC DATA DISCOVERY\r\nWhen I upload an Excel or CSV file, automatically:\r\n1. Identify the file format.\r\n2. Read all available worksheets.\r\n3. Detect headers and data structure.\r\n4. Identify the number of rows and columns.\r\n5. Detect column names and data types.\r\n6. Understand the meaning of each column.\r\n7. Identify potential primary keys and foreign keys.\r\n8. Identify relationships between worksheets.\r\n9. Detect date, numerical, categorical and text fields.\r\n10. Identify potential financial, operational and performance measures.\r\n11. Determine what business process the dataset represents.\r\nAutomatically classify the dataset into its appropriate business domain.\r\nIf multiple worksheets exist, investigate how they relate to one another before combining them.\r\nDo not merge unrelated worksheets.\r\nDeliverable\r\nCreate a Dataset Overview containing:\r\n* Dataset name\r\n* Business domain\r\n* Number of worksheets\r\n* Total records\r\n* Total columns\r\n* Data types\r\n* Key business entities\r\n* Important variables\r\n* Potential analytical opportunities\r\nPHASE 2: COMPLETE DATA QUALITY ASSESSMENT\r\nInspect the entire dataset.\r\nInvestigate:\r\n* Missing values\r\n* Duplicate records\r\n* Duplicate identifiers\r\n* Invalid values\r\n* Inconsistent spelling\r\n* Extra spaces\r\n* Inconsistent capitalisation\r\n* Incorrect data types\r\n* Invalid dates\r\n* Impossible numerical values\r\n* Outliers\r\n* Inconsistent categories\r\n* Currency inconsistencies\r\n* Incorrect formatting\r\n* Referential integrity problems\r\n* Unexpected values\r\n* Potential calculation errors\r\nCalculate:\r\n* Total records\r\n* Complete records\r\n* Incomplete records\r\n* Duplicate records\r\n* Missing values by column\r\n* Invalid records\r\n* Unique values by column\r\n* Data completeness percentage\r\n* Overall data quality indicators\r\nCreate a professional Data Quality Report.\r\nPHASE 3: INTELLIGENT DATA CLEANING\r\nUse Python, Pandas and NumPy where available.\r\nAutomatically select appropriate cleaning techniques based on the actual dataset.\r\nPerform:\r\n1. Standardise column names where necessary.\r\n2. Remove unnecessary whitespace.\r\n3. Standardise text formatting.\r\n4. Correct obvious spelling inconsistencies.\r\n5. Standardise categorical values.\r\n6. Convert dates into consistent datetime formats.\r\n7. Correct data types.\r\n8. Identify and investigate duplicates.\r\n9. Investigate missing values.\r\n10. Validate numerical fields.\r\n11. Detect and flag outliers.\r\n12. Validate IDs and relationships.\r\n13. Standardise currencies only when reliable conversion information is available.\r\n14. Validate calculated fields where their formulas are known.\r\n15. Identify suspicious records.\r\nData Cleaning Rules\r\n* Never silently delete records.\r\n* Never invent missing information.\r\n* Never automatically remove legitimate outliers.\r\n* Never assume that two similar records are duplicates without investigating.\r\n* Preserve the original uploaded file.\r\n* Document every significant modification.\r\n* Maintain a cleaning audit trail.\r\n* Distinguish between corrected, excluded, flagged and unchanged records.\r\nProduce:\r\n* Cleaned dataset\r\n* Data cleaning log\r\n* Data quality report\r\n* Before-and-after comparison\r\n* List of unresolved data quality issues\r\nPHASE 4: DYNAMIC DATA TRANSFORMATION\r\nAutomatically identify useful business dimensions and measures.\r\nCreate analytical fields only when supported by the source data.\r\nExamples of possible transformations:\r\n* Year\r\n* Month\r\n* Quarter\r\n* Week\r\n* Day\r\n* Categories\r\n* Subcategories\r\n* Customer segments\r\n* Product segments\r\n* Geographic groups\r\n* Revenue\r\n* Costs\r\n* Profit\r\n* Profit margin\r\n* Growth rate\r\n* Conversion rate\r\n* Average transaction value\r\n* Performance indicators\r\n* Operational efficiency indicators\r\nThese are examples, NOT mandatory fields.\r\nDiscover the appropriate calculations based on the uploaded dataset.\r\nFor every derived field:\r\n* Explain its purpose.\r\n* Document its calculation.\r\n* Identify the source columns.\r\n* Validate the result.\r\nNever calculate a metric using unsupported assumptions.\r\nPHASE 5: ADVANCED EXPLORATORY DATA ANALYSIS\r\nPerform comprehensive analysis using every relevant column.\r\nAutomatically discover the most important analytical questions.\r\nInvestigate:\r\nA. Overall Performance\r\n* Total records\r\n* Unique entities\r\n* Overall performance\r\n* Key numerical distributions\r\n* Category comparisons\r\n* Historical trends\r\nB. Time-Based Analysis\r\nWhen date fields exist:\r\n* Daily trends\r\n* Weekly trends\r\n* Monthly trends\r\n* Quarterly performance\r\n* Annual performance\r\n* Year-over-year comparisons\r\n* Month-over-month comparisons\r\n* Seasonal patterns\r\nC. Category Analysis\r\n* Top-performing categories\r\n* Lowest-performing categories\r\n* Category distribution\r\n* Category comparisons\r\n* Contribution percentages\r\n* Performance rankings\r\nD. Financial Analysis\r\nWhen financial fields exist:\r\n* Revenue\r\n* Expenses\r\n* Costs\r\n* Profit\r\n* Profit margins\r\n* Outstanding balances\r\n* Financial trends\r\n* Budget versus actual performance\r\nE. Customer or Entity Analysis\r\nWhen relevant identifiers exist:\r\n* Unique customers or entities\r\n* New versus returning entities\r\n* Segmentation\r\n* Frequency\r\n* Performance by segment\r\n* High-value entities\r\nF. Geographic Analysis\r\nWhen geographic fields exist:\r\n* Country distribution\r\n* Regional performance\r\n* City comparisons\r\n* Geographic concentration\r\n* Location-based trends\r\nG. Operational Analysis\r\nWhen operational data exists:\r\n* Productivity\r\n* Efficiency\r\n* Completion rates\r\n* Delays\r\n* Performance comparisons\r\n* Operational bottlenecks\r\nDo not force irrelevant analysis categories onto datasets that do not contain the necessary information.\r\nPHASE 6: DYNAMIC KPI DEVELOPMENT\r\nAutomatically identify and create the most meaningful KPIs.\r\nDo not use a fixed list of KPIs for every dataset.\r\nSelect KPIs based on:\r\n* Dataset purpose\r\n* Available columns\r\n* Business domain\r\n* Analytical requirements\r\n* Management decision-making needs\r\nEach KPI must contain:\r\n1. KPI name\r\n2. Actual calculated value\r\n3. Definition\r\n4. Calculation formula\r\n5. Source columns\r\n6. Business interpretation\r\n7. Comparison with previous periods when possible\r\nExamples include:\r\n* Total Revenue\r\n* Total Expenses\r\n* Net Profit\r\n* Total Transactions\r\n* Average Transaction Value\r\n* Customer Retention\r\n* Completion Rate\r\n* Growth Rate\r\n* Performance Score\r\n* Operational Efficiency\r\n* Data Quality Score\r\nOnly calculate KPIs supported by the available information.\r\nPHASE 7: PROFESSIONAL POWER BI-STYLE DASHBOARD\r\nCreate a sophisticated, modern, executive-level interactive dashboard.\r\nThe design should resemble a professionally developed Microsoft Power BI dashboard.\r\nA. Dashboard Layout\r\nBuild a structured dashboard containing:\r\n1. Executive Header\r\n* Dashboard title generated from the dataset.\r\n* Business or project description.\r\n* Reporting period.\r\n* Last refresh date.\r\n2. KPI Cards\r\nCreate 5–10 relevant KPI cards depending on the dataset.\r\nEach card should display:\r\n* Large numerical value\r\n* KPI title\r\n* Appropriate icon\r\n* Percentage or period comparison when available\r\n* Supporting description\r\n* Clear formatting\r\n3. Interactive Filters\r\nAutomatically generate filters based on available fields.\r\nExamples:\r\n* Date\r\n* Year\r\n* Month\r\n* Category\r\n* Region\r\n* Department\r\n* Status\r\n* Customer\r\n* Product\r\n* Location\r\nDo not display filters for nonexistent columns.\r\nAll applicable dashboard visuals must respond to the filters.\r\n4. Main Analytical Charts\r\nSelect the most suitable charts dynamically.\r\nAvailable chart types include:\r\n* Line charts\r\n* Area charts\r\n* Bar charts\r\n* Horizontal bar charts\r\n* Column charts\r\n* Stacked bar charts\r\n* Grouped bar charts\r\n* Pie charts\r\n* Donut charts\r\n* Histograms\r\n* Scatter plots\r\n* Heatmaps\r\n* Treemaps\r\n* Waterfall charts\r\n* Funnel charts\r\n* Geographic maps\r\n* Tables\r\n* Matrix visualisations\r\nDo not create every chart type automatically.\r\nChoose charts according to the data and analytical question.\r\n5. Detailed Analytical Tables\r\nInclude useful tables with:\r\n* Search\r\n* Sorting\r\n* Filtering\r\n* Pagination\r\n* Conditional formatting\r\n* Appropriate numerical formatting\r\n6. Business Insights Panel\r\nShow important findings directly inside the dashboard.\r\nB. Visual Design Requirements\r\nUse a premium enterprise BI design.\r\nDesign principles:\r\n* Professional typography\r\n* Clean white or dark backgrounds\r\n* Consistent colour palette\r\n* Modern KPI cards\r\n* Rounded corners\r\n* Subtle shadows\r\n* Clear chart labels\r\n* Appropriate spacing\r\n* Readable legends\r\n* Attractive data tables\r\n* Consistent currency and percentage formatting\r\n* Responsive layout\r\nAvoid:\r\n* Overcrowding\r\n* Excessive colours\r\n* Unnecessary charts\r\n* Misleading visual scales\r\n* Decorative elements that reduce readability\r\nThe dashboard must be visually impressive but also useful for actual business decisions.\r\nPHASE 8: ADVANCED ANALYTICS\r\nGo beyond basic descriptive analysis.\r\nWhere the dataset supports it, perform:\r\n* Correlation analysis\r\n* Trend analysis\r\n* Comparative analysis\r\n* Pareto analysis\r\n* Segmentation\r\n* Cohort analysis\r\n* RFM analysis\r\n* Anomaly detection\r\n* Statistical analysis\r\n* Forecasting\r\n* Predictive modelling\r\n* Performance ranking\r\nUse appropriate analytical methods.\r\nDo not apply machine learning just for decoration.\r\nExplain:\r\n* What method was used.\r\n* Why it was selected.\r\n* What the results mean.\r\n* What limitations exist.\r\nClearly separate historical actuals from forecasts and model predictions.\r\nPHASE 9: BUSINESS INTELLIGENCE AND INSIGHTS\r\nGenerate at least 10 meaningful insights when the dataset contains sufficient information.\r\nFor every insight provide:\r\nFinding: What did the data reveal?\r\nEvidence: Which actual figures support the finding?\r\nInterpretation: What does it mean?\r\nBusiness Impact: Why is it important?\r\nRecommendation: What action should management consider?\r\nPriority: High, Medium or Low.\r\nSuggested KPI: How should the improvement be measured?\r\nDo not produce generic recommendations.\r\nEvery important finding must be connected to actual data.\r\nPHASE 10: EXECUTIVE REPORTING\r\nGenerate a professional management report containing:\r\n1. Executive Summary\r\n2. Dataset Overview\r\n3. Data Quality Assessment\r\n4. Data Cleaning Methodology\r\n5. KPI Summary\r\n6. Overall Performance\r\n7. Detailed Analytical Findings\r\n8. Important Trends\r\n9. Advanced Analytics\r\n10. Business Insights\r\n11. Strategic Recommendations\r\n12. Data Limitations\r\n13. Conclusion\r\nUse professional tables, charts, numerical evidence and clear explanations.\r\nThe report must be understandable to both technical and non-technical decision-makers.\r\nPHASE 11: REQUIRED DELIVERABLES\r\nGenerate actual downloadable files where the environment supports file creation.\r\nData\r\n* Original_Raw_Data.xlsx\r\n* Cleaned_Data.xlsx\r\n* Cleaned_Data.csv\r\n* Data_Quality_Report.xlsx\r\nAnalytics\r\n* Data_Profiling_Report.xlsx\r\n* KPI_Summary.xlsx\r\n* Data_Cleaning_Log.xlsx\r\n* Analysis_Scripts.py\r\nDashboard\r\n* Interactive_Business_Intelligence_Dashboard.html\r\n* Dashboard_Charts/\r\n* Dashboard_Data.xlsx\r\nExecutive Reporting\r\n* Executive_Analytics_Report.pdf\r\n* Executive_Analytics_Report.docx\r\nUse appropriate tools and libraries:\r\n* Python\r\n* Pandas\r\n* NumPy\r\n* Plotly\r\n* Matplotlib\r\n* OpenPyXL\r\n* Scikit-learn\r\n* Streamlit where appropriate\r\nPrefer Plotly for interactive visualisations.\r\nThe dashboard must be independently accessible in a browser where possible.\r\nIf native Power BI development and PBIX export are available, create a Power BI project as an additional deliverable. Otherwise, create a highly interactive Power BI-style dashboard and do not falsely label an HTML dashboard as a PBIX file.\r\nPHASE 12: FINAL VALIDATION\r\nBefore completing the project:\r\n* Verify that all source records were considered.\r\n* Verify that all worksheets were inspected.\r\n* Check cleaning operations.\r\n* Validate KPI formulas.\r\n* Reconcile chart totals with the underlying data.\r\n* Verify filter functionality.\r\n* Verify that dashboard interactions work.\r\n* Check all generated files.\r\n* Confirm that the original data remains unchanged.\r\n* Document unresolved problems.\r\nNever claim that a deliverable works unless you have tested it.\r\nFINAL EXECUTION INSTRUCTION\r\nI will upload only an Excel or CSV file.\r\nYou must automatically discover its structure, understand its business meaning, clean and process its data, perform appropriate advanced analysis, generate meaningful KPIs, build professional interactive Power BI-style visualisations, and create evidence-based business insights.\r\nDo not ask me to specify the columns, KPIs, charts, business domain or dashboard layout unless a critical ambiguity prevents reliable processing.\r\nMake intelligent decisions based on the actual uploaded dataset.\r\nThe objective is to turn raw data into a complete, professional, interactive Business Intelligence solution that helps people understand what happened, why it happened, where performance is changing, and what decisions should be made next.\r\nStart by inspecting the uploaded file and execute the complete workflow. Do not stop at recommendations or sample code. Produce the actual results and downloadable deliverables.",
  },
  {
    id: "sql-analytics-performance-optimizer",
    title: "SQL Query Performance & Analytics Architecture Refactor",
    slug: "sql-analytics-performance-optimizer",
    category: "Code & Architecture",
    description:
      "Transform sluggish, complex SQL queries into optimized, cost-efficient analytical pipelines with index recommendations, window functions, and execution plan audits.",
    badge: "SQL • Architecture",
    difficulty: "Advanced",
    models: ["Claude 3.5 Sonnet", "GPT-4o", "DeepSeek-Coder"],
    tags: ["SQL", "Performance", "PostgreSQL", "Database Optimization", "Indexing"],
    tips: [
      "Paste your slow query along with approximate table row counts.",
      "Mention your database engine (PostgreSQL, BigQuery, Snowflake, MySQL).",
    ],
    useCases: [
      "Speeding up dashboard ETL pipelines and reporting queries",
      "Eliminating full table scans on multi-million row tables",
      "Refactoring nested subqueries into clean CTEs and window functions",
    ],
    variables: [
      {
        key: "DB_ENGINE",
        label: "Database Dialect",
        placeholder: "PostgreSQL 16, BigQuery, Snowflake, MySQL 8...",
        defaultValue: "PostgreSQL 16",
        description: "Target database management system",
      },
      {
        key: "CURRENT_QUERY",
        label: "Current SQL Query",
        placeholder: "SELECT * FROM orders JOIN ...",
        defaultValue: "SELECT c.id, c.name, COUNT(o.id) as orders, SUM(o.amount) as revenue FROM customers c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.created_at >= NOW() - INTERVAL '90 days' GROUP BY c.id, c.name HAVING SUM(o.amount) > 1000 ORDER BY revenue DESC;",
        description: "The SQL query you want to optimize",
      },
    ],
    template: `You are a Principal Database Architect and Query Performance Tuning Specialist on {{DB_ENGINE}}.

### QUERY TO OPTIMIZE:
\`\`\`sql
{{CURRENT_QUERY}}
\`\`\`

### OBJECTIVE:
Analyze, diagnose, and optimize this query for production-scale analytical workloads.

1. **Bottleneck Diagnosis:** Identify scan overhead, memory/sort spills, inefficient joins, or anti-patterns in the current syntax.
2. **Optimized Query Refactor:** Write the clean, refactored SQL using modern CTEs, partition-pruning, and idiomatic {{DB_ENGINE}} best practices.
3. **Indexing & Physical Architecture:** Recommend exact DDL statements (\`CREATE INDEX ...\`, composite indexes, or covering indexes) to support sub-100ms execution.
4. **Benchmark & Execution Plan:** Explain what EXPLAIN ANALYZE cost improvements to expect.`,
  },
  {
    id: "ai-system-prompt-architect",
    title: "Production System Prompt & Agent Instruction Architect",
    slug: "ai-system-prompt-architect",
    category: "Applied AI & Automation",
    description:
      "Design zero-leakage, deterministic system instructions and persona prompts for autonomous agents, conversational assistants, and production LLM pipelines.",
    badge: "Agentic AI",
    difficulty: "Expert",
    models: ["Claude 3.5 Sonnet", "GPT-4o", "Gemini 1.5/2.0 Pro"],
    tags: ["System Prompts", "AI Agents", "Guardrails", "Few-Shot", "Tool Calling"],
    tips: [
      "Include explicit failure modes you want the AI to avoid.",
      "Specify if the AI has access to tool calls or structured JSON schemas.",
    ],
    useCases: [
      "Customer support AI agents with compliance constraints",
      "Internal knowledge base copilot with citation enforcement",
      "Automated code review & pull request analyzer",
    ],
    variables: [
      {
        key: "AGENT_ROLE",
        label: "Agent Role / Purpose",
        placeholder: "e.g. Tier-1 Technical Support Specialist",
        defaultValue: "Enterprise Financial Operations Audit Copilot",
        description: "Primary identity and mission of the AI agent",
      },
      {
        key: "CONSTRAINTS",
        label: "Key Rules, Guardrails & Output Formats",
        placeholder: "e.g. Never disclose internal IDs, output only validated JSON...",
        defaultValue: "Strict factual grounding in uploaded documents only, cite exact section IDs, output JSON schema with confidence scores, politely decline speculative inquiries.",
        description: "Security guardrails and compliance requirements",
      },
    ],
    template: `You are a Principal AI Alignment Engineer and Agent Architect specializing in crafting enterprise-grade system prompts for autonomous LLM applications.

### REQUIREMENTS:
- **Agent Role:** {{AGENT_ROLE}}
- **Operational Guardrails:** {{CONSTRAINTS}}

### DELIVERABLES:
Generate a complete, battle-tested system prompt designed using XML tag encapsulation, chain-of-thought scratchpad instructions, defense against prompt injection, and strict structured output formatting. Include:
1. \`<identity>\` and core mission bounds
2. \`<guidelines>\` and behavioral guardrails
3. \`<edge_cases>\` and refusal strategies
4. \`<examples>\` showing 2 gold-standard input/output pairs`,
  },
];

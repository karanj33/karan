// Product marks are bundled locally from SVG Logos (gilbarbara/logos, CC0).
import cleaning from "@/assets/skills/cleaning.svg";
import css3 from "@/assets/skills/css3.svg";
import dataWrangling from "@/assets/skills/data-wrangling.svg";
import dax from "@/assets/skills/dax.svg";
import eda from "@/assets/skills/eda.svg";
import excel from "@/assets/skills/excel.svg";
import generativeAi from "@/assets/skills/generative-ai.svg";
import github from "@/assets/skills/github.svg";
import html5 from "@/assets/skills/html5.svg";
import jupyter from "@/assets/skills/jupyter.svg";
import kpiReporting from "@/assets/skills/kpi-reporting.svg";
import machineLearning from "@/assets/skills/machine-learning.svg";
import matplotlib from "@/assets/skills/matplotlib.png";
import numpy from "@/assets/skills/numpy.svg";
import pandas from "@/assets/skills/pandas.svg";
import powerBi from "@/assets/skills/power-bi.svg";
import powerQuery from "@/assets/skills/power-query.svg";
import promptEngineering from "@/assets/skills/prompt-engineering.svg";
import python from "@/assets/skills/python.svg";
import seaborn from "@/assets/skills/seaborn.png";
import sql from "@/assets/skills/sql.svg";
import statisticalAnalysis from "@/assets/skills/statistical-analysis.svg";
import tableau from "@/assets/skills/tableau.svg";
import vscode from "@/assets/skills/vscode.svg";

export const profile = {
  name: "Karan Jatavath",
  firstName: "Karan",
  lastName: "Jatavath",
  tagline: "AI & ML",
  branch: "CSE (AI & ML)",
  location: "Hyderabad, India",
  email: "karanjatavath@gmail.com",
  github: "https://github.com/karanj33",
  linkedin: "https://www.linkedin.com/in/karan-jatavath/",
  availability: "Open to opportunities",
  summary:
    "I am a curious and enthusiastic person who enjoys learning new things, exploring ideas, and solving problems. I believe in continuous learning, improving my skills, and turning ideas into reality.",
  resumeUrl: "/Karan-Jatavath-Resume.pdf",
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
] as const;

export type NavId = (typeof navItems)[number]["id"];

export const skills = [
  {
    name: "SQL",
    icon: sql,
    detail: "Joins, subqueries, CTEs and window functions",
  },
  {
    name: "Python",
    icon: python,
    detail: "Data analysis, scripting and visualization",
  },
  {
    name: "Power BI",
    icon: powerBi,
    detail: "Dashboards, reports and data modeling",
  },
  {
    name: "Excel",
    icon: excel,
    detail: "Pivot tables, VLOOKUP, charts and analysis",
  },
  {
    name: "Pandas",
    icon: pandas,
    detail: "Cleaning, transforming and aggregating data",
  },
  {
    name: "NumPy",
    icon: numpy,
    detail: "Arrays, matrices and random sampling",
  },
  {
    name: "Matplotlib",
    icon: matplotlib,
    detail: "Custom plots, charts and data exploration",
  },
  {
    name: "Seaborn",
    icon: seaborn,
    detail: "Distributions, categorical plots and heatmaps",
  },
  {
    name: "Data Cleaning",
    icon: cleaning,
    detail: "Missing values, outliers, formatting and validation",
  },
  {
    name: "EDA",
    icon: eda,
    detail: "Univariate, bivariate and multivariate analysis",
  },
  { name: "Tableau", icon: tableau, detail: "Interactive data visualization" },
  {
    name: "Jupyter Notebook",
    icon: jupyter,
    detail: "Exploratory analysis and documentation",
  },
  { name: "DAX", icon: dax, detail: "Measures, calculated columns and formulas" },
  {
    name: "Power Query",
    icon: powerQuery,
    detail: "Data transformation and ETL flows",
  },
  {
    name: "Machine Learning",
    icon: machineLearning,
    detail: "Model building and prediction fundamentals",
  },
  {
    name: "Generative AI",
    icon: generativeAi,
    detail: "AI-assisted building and prototyping",
  },
  {
    name: "Prompt Engineering",
    icon: promptEngineering,
    detail: "Structured prompts for reliable AI outputs",
  },
  { name: "HTML5", icon: html5, detail: "Semantic, accessible page structures" },
  { name: "CSS3", icon: css3, detail: "Layout, responsiveness and styling" },
  {
    name: "GitHub",
    icon: github,
    detail: "Project repositories and collaboration",
  },
  { name: "VS Code", icon: vscode, detail: "Primary code editor and workspace" },
  {
    name: "Statistical Analysis",
    icon: statisticalAnalysis,
    detail: "Distributions, correlation and comparison",
  },
  {
    name: "Data Wrangling",
    icon: dataWrangling,
    detail: "Tidying, joining and reshaping datasets",
  },
  {
    name: "KPI Reporting",
    icon: kpiReporting,
    detail: "Dashboards and performance metrics",
  },
] as const;

export type Project = {
  id: string;
  kicker: string;
  title: string;
  subtitle?: string;
  summary: string;
  findings: string[];
  github: string;
};

export const projects: Project[] = [
  {
    id: "telco",
    kicker: "Telecom · Retention analytics",
    title: "Telco Customer Churn & Revenue Analysis",
    summary:
      "I compared contract types, customer tenure and payment methods to find out which subscribers were most likely to leave.",
    findings: [
      "Analyzed $21.37M in revenue and found an overall churn rate of 26.54%.",
      "Churn reached 45.84% on month-to-month contracts and about 43% in the first 20 months.",
      "Senior citizens had a churn rate of 41.68%, compared with 23.61% for other customers.",
      "Built interactive dashboards to compare customer segments, track revenue and guide retention efforts.",
    ],
    github: "https://github.com/karanj33/Telco-Customer-Churn-Revenue-Analysis",
  },
  {
    id: "retail-margin",
    kicker: "Retail · Profitability analytics",
    title: "Retail Sales & Profitability Analysis",
    summary:
      "I examined how discounts, product mix and shipping times affected performance across categories and regions.",
    findings: [
      "Analyzed 2.3M in sales with an overall profit margin of 12.5%.",
      "Furniture earned a 2.49% margin compared with 17.40% for Technology.",
      "Identified loss-making products and subcategories where larger discounts cut deeply into margins.",
      "Built a dashboard to track sales, profit, orders and delivery times.",
    ],
    github:
      "https://github.com/karanj33/Retail-Sales-Profitability-Analysis-Dashboard",
  },
  {
    id: "rfm",
    kicker: "Retail · Customer segmentation",
    title: "Retail Revenue Optimization using RFM Analysis",
    summary:
      "I grouped customers by how recently they bought, how often they purchased and how much they spent to identify opportunities for repeat sales.",
    findings: [
      "Segmented 4.34K customers using quantile-based RFM scores and found that 47% were classified as lost.",
      "Developed an interactive dashboard tracking £8.89M in revenue, order value and customer segments.",
      "Found that sales depended heavily on the UK market and the final quarter of the year.",
      "Spotted frequent off-season buyers who may be interested in wholesale offers.",
    ],
    github: "https://github.com/karanj33/retail-revenue-optimization-rfm",
  },
];

export const buildProject: Project = {
  id: "kisan-sahayak",
  kicker: "Agriculture · Applied AI",
  title: "Kisan Sahayak",
  subtitle: "AI-Powered Smart Farming Assistant",
  summary:
    "I built a web app that helps farmers check crop health, find government schemes and get advice in their own language. Farmers can also connect with one another for support.",
  findings: [
    "Built a web application for crop disease detection and government scheme discovery.",
    "Added multilingual voice interaction and AI recommendations to make the app more accessible to farmers.",
  ],
  github: "https://github.com/karanj33/AgroSmartAI",
};

export const education = [
  {
    period: "2027",
    level: "Undergraduate",
    degree: "B.Tech in CSE (AI & ML)",
    institution:
      "Siddhartha Institute of Engineering & Technology (SIET), Hyderabad",
    cgpa: 8.02,
  },
  {
    period: "2023",
    level: "Senior Secondary",
    degree: "Intermediate (MPC)",
    institution:
      "Government Junior College, Pargi - Vidyaranya Puri, Vikarabad",
    cgpa: 6.88,
  },
  {
    period: "2021",
    level: "Secondary School",
    degree: "Secondary School Certificate (SSC)",
    institution: "ZPHS Mujahidpur, Kulkacherla, Vikarabad",
    cgpa: 8.7,
  },
] as const;

export type Award = {
  place: string;
  title: string;
  by: string;
  points: string[];
  tone: "gold" | "violet";
  link?: string;
};

export const awards: Award[] = [
  {
    place: "3rd place",
    title: "GenAI Forge 2026 National Hackathon",
    by: "SmartBridge, in collaboration with NASSCOM FutureSkills Prime",
    link: "https://lnkd.in/p/d7MTA2Pb",
    points: [
      "Led a team to design and deliver an AI-powered web application using Generative AI to address real-world industry problems.",
      "Coordinated task allocation, development workflow and project delivery within tight deadlines.",
      "Presented the solution to judges, demonstrating practical impact and scalability.",
    ],
    tone: "gold",
  },
  {
    place: "2nd place",
    title: "Code Debugging Competition",
    by: "SIET Department-Level Coding Contest",
    link: "https://lnkd.in/p/d2NHq6HH",
    points: [
      "Efficiently debugged and resolved complex logical and runtime errors in competitive, speed-coding scenarios.",
      "Adept at rapid diagnostic analysis and code refactoring under restrictive real-time constraints.",
    ],
    tone: "violet",
  },
];

export const certifications = [
  { title: "Python Programming Course", issuer: "GeeksforGeeks" },
  { title: "Introduction to Prompt Engineering", issuer: "Simplilearn" },
  {
    title: "Digital Productivity with AI",
    issuer: "UNICEF / YuWaah Generation Unlimited",
  },
] as const;

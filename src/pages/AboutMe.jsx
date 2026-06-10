import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLinkedin,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";
import {
  faBriefcase,
  faGraduationCap,
  faAward,
  faCode,
  faChevronDown,
  faChevronUp,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
const PROFILE_IMAGE = "https://avatars.githubusercontent.com/u/61373052?v=4";

const skills = {
  "Machine Learning & AI": [
    "PyTorch",
    "Transformers",
    "Tokenization",
    "One-shot / Few-shot Evaluation",
    "RAG",
    "Reinforcement Learning",
  ],
  "Classical ML & Statistics": [
    "XGBoost",
    "scikit-learn",
    "Regression",
    "Survival Analysis",
    "A/B Testing",
    "Causal Inference",
  ],
  "Responsible AI": [
    "Bias Detection & Mitigation",
    "Fairness",
    "Model Governance",
    "Explainability",
    "Regulated-Healthcare Compliance",
  ],
  "Languages & Data": [
    "Python",
    "SQL",
    "JavaScript",
    "Longitudinal Claims Data",
    "Pharmacy Data",
  ],
  "Cloud & Engineering": [
    "AWS Lambda",
    "DynamoDB",
    "API Gateway",
    "S3",
    "IAM",
    "CI/CD",
    "REST APIs",
  ],
};

const experience = [
  {
    title: "Data Scientist II",
    company: "Cigna-Evernorth",
    period: "Apr 2024 – Present",
    bullets: [
      "Led development of a transformer-based medical foundation model trained on longitudinal claims and pharmacy data, designed to generalize across 120+ predictive use cases — cutting per-use-case model development time from weeks to days.",
      "Built and deployed an enterprise GenAI insights platform used by business and clinical teams to generate predictive insights and client-ready outputs, replacing manual analyst workflows.",
      "Developed a GenAI application for natural-language exploratory data analysis with automated SQL generation and execution, enabling non-technical stakeholders to query enterprise claims data directly.",
      "Partnered with engineering, clinical, and compliance leadership to productionize responsible AI standards (bias detection, fairness, explainability) across enterprise ML systems.",
      "Owned lifecycle of 90+ production ML models across population health and engagement; managed a team of 3 data scientists.",
    ],
  },
  {
    title: "Data Scientist I",
    company: "Cigna-Evernorth",
    period: "Feb 2023 – Mar 2024",
    bullets: [
      "Led development of CardioDiabesity, a flagship complications prediction model; engineered 100+ clinical features and defined modeling strategy for high-risk population targeting.",
      "Built 12 production ML models for medication adherence and population health, integrating claims, pharmacy, and marketing data across 3M+ members.",
      "Filed U.S. patent (US20240296371A1) for automated bias detection and mitigation system in production ML pipelines.",
      "Delivered ~29% improvement in minimum AIR for the diabetes progression model, eliminating demographic bias while preserving predictive strength.",
    ],
  },
  {
    title: "Data Scientist Intern",
    company: "Cigna-Evernorth",
    period: "May 2022 – Oct 2022",
    bullets: [
      "Developed an automated ML pipeline reducing model development time by ~20.5 hours per model across 200+ recurring builds.",
      "Built and deployed 6 predictive models for medication adherence programs used by 3M+ members.",
    ],
  },
  {
    title: "Data Scientist",
    company: "Eaton",
    period: "Dec 2017 – Dec 2020",
    bullets: [
      "Delivered $1M+ annual cost savings by building an end-to-end document intelligence pipeline (OCR + ML) on 400K+ engineering drawings.",
      "Generated $500K+ savings via an NLP-based email automation system (96% accuracy) and internal workflow tools built with Python and Django.",
    ],
  },
];

const ExperienceCard = ({ item, index }) => {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className="relative pl-8 border-l-2 border-base-300 last:border-transparent">
      <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-neutral border-2 border-base-100 shadow" />
      <div
        className="bg-base-100 rounded-xl shadow-sm border border-base-200 p-5 mb-6 cursor-pointer hover:shadow-md transition-shadow duration-200"
        onClick={() => setOpen((o) => !o)}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-base-content text-base">{item.title}</h3>
            <p className="text-base-content/60 text-sm mt-0.5">
              {item.company} &middot; {item.period}
            </p>
          </div>
          <FontAwesomeIcon
            icon={open ? faChevronUp : faChevronDown}
            className="text-base-content/50 mt-1 flex-shrink-0"
          />
        </div>
        {open && (
          <ul className="mt-3 space-y-2 text-sm text-base-content/80 leading-relaxed list-none">
            {item.bullets.map((b, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-base-content/40 flex-shrink-0" />
                {b}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

const AboutMe = () => {
  return (
    <div className="min-h-screen bg-base-200">
      {/* Hero */}
      <section className="bg-base-100 border-b border-base-300">
        <div className="max-w-4xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-10">
          <div className="relative flex-shrink-0">
            <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden ring-4 ring-base-300 shadow-lg bg-base-200 flex items-center justify-center">
              <img
                src={PROFILE_IMAGE}
                alt="Sandip Sonawane"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold text-base-content font-mulish">
              Sandip Sonawane
            </h1>
            <p className="mt-2 text-lg text-base-content/60 font-medium">
              Data Scientist II &middot; Cigna-Evernorth
            </p>
            <p className="mt-4 text-base-content/70 max-w-xl leading-relaxed text-sm">
              Building large-scale predictive and generative AI systems in
              regulated healthcare. Passionate about responsible AI, foundation
              models, and translating complex data into measurable business
              impact.
            </p>
            <div className="mt-5 flex flex-wrap justify-center md:justify-start gap-3">
              <a
                href="https://www.linkedin.com/in/sandip-sonawane-32b759ba/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-neutral text-neutral-content rounded-lg text-sm font-medium hover:opacity-90 transition-opacity duration-200"
              >
                <FontAwesomeIcon icon={faLinkedin} />
                LinkedIn
              </a>
              <a
                href="https://github.com/SandipSonawane"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-base-200 text-base-content rounded-lg text-sm font-medium hover:bg-base-300 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faGithub} />
                GitHub
              </a>
              <a
                href="mailto:sonawane.sandipb1@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2 bg-base-200 text-base-content rounded-lg text-sm font-medium hover:bg-base-300 transition-colors duration-200"
              >
                <FontAwesomeIcon icon={faEnvelope} />
                Email
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-12 space-y-14">

        {/* Experience */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-neutral rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faBriefcase} className="text-neutral-content text-sm" />
            </div>
            <h2 className="text-xl font-bold text-base-content">Experience</h2>
          </div>
          <div>
            {experience.map((item, i) => (
              <ExperienceCard key={i} item={item} index={i} />
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-neutral rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faCode} className="text-neutral-content text-sm" />
            </div>
            <h2 className="text-xl font-bold text-base-content">Technical Skills</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="bg-base-100 rounded-xl border border-base-200 shadow-sm p-5"
              >
                <h3 className="text-sm font-semibold text-base-content mb-3">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-base-200 text-base-content/80 rounded-full text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-neutral rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faGraduationCap} className="text-neutral-content text-sm" />
            </div>
            <h2 className="text-xl font-bold text-base-content">Education</h2>
          </div>
          <div className="bg-base-100 rounded-xl border border-base-200 shadow-sm p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="font-bold text-base-content">
                University of Illinois at Urbana-Champaign
              </h3>
              <p className="text-base-content/60 text-sm mt-0.5">
                M.S. in Statistics &middot; GPA 3.96 / 4.00
              </p>
            </div>
            <span className="text-sm text-base-content/50 whitespace-nowrap">
              Jan 2021 – Dec 2022
            </span>
          </div>
        </section>

        {/* Patents & Certifications */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-neutral rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faAward} className="text-neutral-content text-sm" />
            </div>
            <h2 className="text-xl font-bold text-base-content">
              Patents &amp; Certifications
            </h2>
          </div>
          <div className="space-y-3">
            {[
              {
                title: "Automated Machine Learning Bias Mitigation System",
                subtitle: "US Patent · US20240296371A1",
              },
              {
                title: "AWS Certified Developer – Associate",
                subtitle: "Amazon Web Services",
              },
              {
                title: "Applied Generative AI for Digital Transformation",
                subtitle: "MIT Professional Education",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-base-100 rounded-xl border border-base-200 shadow-sm p-5 flex items-start gap-4"
              >
                <div className="w-2 h-2 rounded-full bg-neutral mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-base-content text-sm">{item.title}</p>
                  <p className="text-base-content/50 text-xs mt-0.5">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-neutral rounded-2xl p-8 text-center text-neutral-content">
          <h2 className="text-2xl font-bold mb-2">Let's connect</h2>
          <p className="text-neutral-content/70 text-sm mb-6 max-w-md mx-auto">
            Whether it's a data science opportunity, a collaboration on AI
            research, or just a chat — I'm always happy to hear from you.
          </p>
          <a
            href="mailto:sonawane.sandipb1@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-base-100 text-base-content rounded-lg font-semibold text-sm hover:bg-base-200 transition-colors duration-200"
          >
            <FontAwesomeIcon icon={faEnvelope} />
            Get in Touch
          </a>
        </section>

      </div>
    </div>
  );
};

export default AboutMe;

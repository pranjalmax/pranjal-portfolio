// src/sections/ExperienceSection.tsx

function ExperienceSection() {
  const roles = [
    {
      company: "Revive Software Systems Inc.",
      title: "Software Engineer",
      period: "Feb 2025 – Oct 2026",
      focus:
        "GenAI enterprise platform (NINO360), AI integration, Python/JSON, AWS infrastructure, and DevOps automation.",
      highlights: [
        "Developed core components of NINO360 (GenAI platform) and integrated AI modules across CRM, HR, and Finance using Python.",
        "Built AI-driven automation that reduced operational errors by ~60% by removing manual data entry and enforcing validation rules.",
        "Architected AWS infrastructure (EC2, S3, DynamoDB, Lambda) for high availability and multi-environment deployments.",
        "Implemented CI/CD with Jenkins to cut deployment cycles by ~40% and ensure predictable releases.",
        "Automated provisioning with Ansible and CloudFormation, reducing manual setup time by ~70%.",
        "Containerized services with Docker/Kubernetes to improve scalability and resource utilization.",
        "Set up monitoring (CloudWatch, Nagios) to sustain ~99.9% uptime and enable fast incident response."
      ]
    },
    {
      company: "Metahorizon",
      title: "Software Developer",
      period: "Feb 2024 – Feb 2025",
      focus:
        "React/Spring Boot full-stack development, microservices migration, and performance optimization.",
      highlights: [
        "Built 10+ reusable React components, reducing front-end build time by ~20% via shared patterns.",
        "Optimized Java/Spring Boot APIs, cutting server response time by ~15% and improving reliability.",
        "Integrated React frontend with Spring Boot APIs for platforms supporting 5,000+ monthly users.",
        "Reduced production bugs by ~25% by adding unit tests (JUnit, Mockito) and tightening review standards.",
        "Helped migrate legacy services to microservices, reducing deployment downtime by ~30%.",
        "Implemented Redux state management, lowering data-loading mismatches by ~40% in complex views."
      ]
    },
    {
      company: "Tinker Tech Logix",
      title: "Software Developer",
      period: "Nov 2022 – Dec 2023",
      focus:
        "ERP web modules, internal tools, API design (Swagger/OpenAPI), and workflow stabilization.",
      highlights: [
        "Built ERP web modules using Spring Boot and Swagger, translating requirements into maintainable features.",
        "Implemented REST endpoints and validation patterns to stabilize workflows and reduce user failures.",
        "Refined UI flows for forms and approvals, improving usability and reducing back-and-forth.",
        "Added documentation (API usage, setup) to accelerate team ramp-up and support smoother releases.",
        "Applied Git-based workflows and testing to reduce regressions during iterations."
      ]
    },
    {
      company: "ECS",
      title: "Intern, Cloud Server & Data Management",
      period: "May 2019 – Aug 2019",
      focus:
        "Cloud infra support, backup/restore workflows, monitoring, and data migration.",
      highlights: [
        "Assisted in setting up cloud servers, daily backups, and monitoring alerts (cron), ensuring stable uptime.",
        "Supported data migration tasks and documented handling practices to improve clarity and consistency.",
        "Validated data consistency after migration and improved folder/permission structures."
      ]
    }
  ];

  return (
    <section id="experience" className="pt-16 pb-16">
      <div className="mb-6">
        <h2 className="text-slate-100 text-2xl md:text-3xl font-semibold tracking-tight">
          Experience
        </h2>
        <p className="mt-2 text-xs md:text-sm text-slate-400 max-w-2xl">
          Roles where I’ve been accountable for real systems: production apps,
          APIs, data, reliability, and the workflows around them.
        </p>
      </div>

      <div className="relative">
        {/* Vertical timeline spine */}
        <div className="absolute left-2 md:left-3 top-2 bottom-4 w-px bg-slate-800/70 pointer-events-none" />

        <div className="space-y-4 md:space-y-5">
          {roles.map((role, idx) => (
            <div
              key={role.company}
              className="relative pl-7 md:pl-9"
            >
              {/* Timeline node */}
              <div
                className={`
                  absolute left-1 md:left-2 top-4
                  h-2.5 w-2.5 rounded-full
                  ${idx === 0 ? "bg-sky-400" : "bg-slate-500"}
                  shadow-[0_0_10px_rgba(56,189,248,0.9)]
                `}
              />

              {/* Role card */}
              <div
                className="
                  rounded-2xl border
                  bg-slate-900/40
                  border-slate-800/80
                  hover:border-sky-500/70 hover:bg-slate-900/80
                  transition-all duration-300
                  shadow-[0_18px_48px_rgba(15,23,42,0.7)]
                  px-4 py-3 md:px-5 md:py-4
                "
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <h3 className="text-slate-100 text-sm md:text-base font-semibold">
                      {role.title}
                    </h3>
                    <span className="text-sky-400 text-xs md:text-sm font-semibold">
                      — {role.company}
                    </span>
                  </div>
                  <div className="text-[9px] md:text-[10px] text-slate-400">
                    {role.period}
                  </div>
                </div>

                <div className="mt-1.5 text-[9px] md:text-[10px] text-slate-400">
                  {role.focus}
                </div>

                {/* Impact-style paragraphs */}
                <div className="mt-2 space-y-1.5 text-[8px] md:text-[9px] text-slate-300/95 leading-relaxed">
                  {role.highlights.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;

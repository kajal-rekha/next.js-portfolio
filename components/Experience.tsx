import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import Reveal from "./Reveal";

const experienceItems = [
  {
    role: "Junior Web Developer",
    workType: "Remote",
    company: "Spinner Tech",
    period: "Nov 2024 – Apr 2025",
    responsibilities: [
      "Developed responsive web applications using React.js, Next.js, and Tailwind CSS.",
      "Built RESTful APIs using Node.js, Express.js, and MongoDB.",
      "Implemented secure authentication and authorization for web applications.",
      "Debugged, optimized, and maintained frontend and backend application features.",
      "Improved code maintainability through reusable components and efficient state management.",
    ],
    tech: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
    ],
  },
];

const educationItems = [
  {
    degree: "Master of Arts (M.A.) in History",
    institution: "Chattogram College",
    period: "Mar 2021 – Sep 2022",
    location: "Chattogram, Bangladesh",
    summary:
      "Completed my Master of Arts (M.A.) in History from Chattogram College, developing strong analytical thinking, research, critical reasoning, and structured communication skills. The program also strengthened my discipline, attention to detail, and commitment to continuous learning.",
    skills: [
      "Analytical Thinking",
      "Research",
      "Critical Reasoning",
      "Communication",
      "Attention to Detail",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="section-shell scroll-mt-20 bg-[#f8f9fc]"
    >
      <div className="wrapper">
        {/* Section Header */}
        <Reveal animation="fade-up">
          <div className="mb-12 max-w-2xl">
            <p className="section-kicker">Background</p>

            <h2 className="section-title text-left">
              Experience &amp; Education
            </h2>

            <p className="section-copy">
              My professional experience building full-stack web applications
              and my academic background.
            </p>
          </div>
        </Reveal>

        {/* Content Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Professional Experience */}
          <Reveal
            animation="fade-right"
            delay={100}
            className="flex flex-col gap-5"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                <Briefcase size={17} />
              </div>
              <h3 className="text-lg font-bold text-primary">
                Professional Experience
              </h3>
            </div>

            {experienceItems.map((item) => (
              <article
                key={`${item.company}-${item.period}`}
                className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_35px_rgba(33,24,68,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-blue/30 hover:shadow-[0_16px_40px_rgba(33,24,68,0.08)] sm:p-7"
              >
                <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary via-blue to-secondary" />

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h4 className="text-xl font-bold text-primary">
                        {item.role}
                      </h4>
                      <span className="rounded-full bg-blue/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue">
                        {item.workType}
                      </span>
                    </div>

                    <p className="mt-1 text-sm font-semibold text-slate-600">
                      {item.company}
                    </p>
                  </div>

                  <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
                    <Calendar size={13} className="text-blue" />
                    {item.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {item.responsibilities.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-5">
                    {item.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </Reveal>

          {/* Education */}
          <Reveal
            animation="fade-left"
            delay={200}
            className="flex flex-col gap-5"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue/10 text-blue">
                <GraduationCap size={18} />
              </div>
              <h3 className="text-lg font-bold text-primary">Education</h3>
            </div>

            {educationItems.map((edu) => (
              <article
                key={edu.degree}
                className="relative flex flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_35px_rgba(33,24,68,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-blue/30 hover:shadow-[0_16px_40px_rgba(33,24,68,0.08)] sm:p-7"
              >
                <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-blue to-secondary" />

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h4 className="text-xl font-bold leading-snug text-primary">
                      {edu.degree}
                    </h4>

                    <p className="mt-1 text-sm font-semibold text-blue">
                      {edu.institution}
                    </p>

                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin size={13} className="text-slate-400" />
                      {edu.location}
                    </p>
                  </div>

                  <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
                    <Calendar size={13} className="text-blue" />
                    {edu.period}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-600">
                  {edu.summary}
                </p>

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-5">
                    {edu.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Experience;

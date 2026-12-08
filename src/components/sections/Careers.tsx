import { useState } from "react";

import { DEFAULT_JOBS, type Job } from "../../data/siteData";

export function Careers() {
  const jobs: Job[] = DEFAULT_JOBS.filter(
    (job) => new Date(`${job.closing}T23:59:59`).getTime() >= Date.now(),
  );

  const [selected, setSelected] = useState<Job | null>(null);

  const [filterDept, setFilterDept] = useState("All");

  const departments = [
    "All",

    ...Array.from(new Set(jobs.map((j) => j.department))),
  ];

  const visible =
    filterDept === "All"
      ? jobs
      : jobs.filter((j) => j.department === filterDept);

  const daysUntilClose = (closing: string) => {
    const closingDate = new Date(`${closing}T23:59:59`);

    const diff = Math.ceil((closingDate.getTime() - Date.now()) / 86400000);

    return diff > 0 ? `${diff} days remaining` : "Closed";
  };

  const renderDetails = (job: Job) => {
    const closingDate = new Date(job.closing).toLocaleDateString("en-ZA", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const detailSections = [
      { title: "Accountability", items: job.accountabilities },
      { title: "Authority", items: job.authorities },
      { title: "Responsibilities", items: job.responsibilities },
      { title: "Requirements", items: job.requirements },
    ].filter((section) => section.items?.length);

    return (
      <div>
        <span className="section-label mb-3 block break-words [overflow-wrap:anywhere]">
          {job.department}
        </span>
        <h3 className="mb-3 break-words [overflow-wrap:anywhere] text-pretty font-display font-800 uppercase text-[#F5F3EF] text-2xl sm:text-3xl leading-tight">
          {job.title}
        </h3>
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="max-w-full break-words [overflow-wrap:anywhere] font-mono-data text-[0.55rem] tracking-wide uppercase px-2 py-1 bg-[rgba(135,27,26,0.2)] text-[#a82221]">
            {job.type}
          </span>
          <span className="max-w-full break-words [overflow-wrap:anywhere] font-mono-data text-[0.55rem] tracking-wide uppercase px-2 py-1 border border-[rgba(217,173,39,0.15)] text-[#7C7C7C]">
            {job.location}
          </span>
          <span className="max-w-full break-words [overflow-wrap:anywhere] font-mono-data text-[0.55rem] tracking-wide uppercase px-2 py-1 text-[#7C7C7C]">
            Closes: {closingDate}
          </span>
        </div>
        <span className="gold-rule mb-6" />
        <p className="mb-6 max-w-prose break-words [overflow-wrap:anywhere] whitespace-pre-line text-sm leading-7 text-[#a8a8a8] sm:text-base">
          {job.description}
        </p>
        <div className="mb-8 flex flex-col gap-6">
          {detailSections.map((section) => (
            <div key={section.title}>
              <div className="font-mono-data text-[0.6rem] tracking-widest uppercase text-[#D9AD27] mb-3">
                {section.title}
              </div>
              <ul className="flex flex-col gap-2">
                {section.items?.map((item, i) => (
                  <li
                    key={i}
                    className="flex min-w-0 items-start gap-3 text-sm text-[#a8a8a8]"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#871B1A] shrink-0 mt-2" />
                    <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="border-t border-[rgba(217,173,39,0.15)] pt-6 text-sm leading-7 text-[#a8a8a8]">
          If you meet the requirements and are interested in this opportunity,
          submit your application to{" "}
          <a
            href={`mailto:career@advantageairtravel.com?subject=${encodeURIComponent(`Application for ${job.title}`)}`}
            className="break-words [overflow-wrap:anywhere] text-[#D9AD27] underline underline-offset-4 transition-colors hover:text-[#F5F3EF]"
          >
            career@advantageairtravel.com
          </a>{" "}
          on or before{" "}
          <span className="text-sm text-[#D9AD27]">{closingDate}</span>.
        </p>
      </div>
    );
  };

  return (
    <section id="careers" className="bg-[#231F20] py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="section-label mb-4 block">Join Our Team</span>
            <h2
              className="font-display font-800 uppercase text-[#F5F3EF] leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Careers at
              <br />
              Advantage Air Travel
            </h2>
            <p className="text-[#7C7C7C] text-sm mt-4 max-w-md">
              We recruit aviation professionals who share our commitment to
              safety, precision, and service excellence.
            </p>
          </div>
        </div>

        {jobs.length === 0 ? (
          <div className="border border-[rgba(217,173,39,0.15)] px-8 py-12 text-center">
            <span className="section-label mb-4 block">No Open Positions</span>
            <h3 className="font-display font-700 uppercase text-[#F5F3EF] text-2xl mb-3">
              No vacancies at the moment
            </h3>
            <p className="text-[#7C7C7C] text-sm">
              There are no open positions right now. Please check back soon for
              future opportunities.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap gap-2 mb-8">
              {departments.map((d) => (
                <button
                  key={d}
                  onClick={() => setFilterDept(d)}
                  className="font-mono-data text-[0.65rem] tracking-widest uppercase px-3 py-2 border transition-colors"
                  style={{
                    borderColor:
                      filterDept === d ? "#871B1A" : "rgba(217,173,39,0.15)",

                    color: filterDept === d ? "#F5F3EF" : "var(--theme-muted)",

                    background: filterDept === d ? "#871B1A" : "transparent",
                  }}
                >
                  {d}
                </button>
              ))}
            </div>

            <div className="grid items-start gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <div className="flex flex-col gap-2">
                {visible.length === 0 && (
                  <div className="p-8 border border-[rgba(217,173,39,0.1)] text-[#7C7C7C] text-sm text-center">
                    No positions in this department.
                  </div>
                )}
                {visible.map((job) => {
                  const closed =
                    new Date(`${job.closing}T23:59:59`) < new Date();

                  return (
                    <div key={job.id} className="flex min-w-0 flex-col gap-2">
                      <div
                        onClick={() => setSelected(job)}
                        className="group min-w-0 p-5 border cursor-pointer transition-all"
                        style={{
                          borderColor:
                            selected?.id === job.id
                              ? "#D9AD27"
                              : "rgba(217,173,39,0.15)",

                          background:
                            selected?.id === job.id
                              ? "rgba(217,173,39,0.05)"
                              : "transparent",
                        }}
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="min-w-0 break-words [overflow-wrap:anywhere] text-pretty font-display font-700 uppercase text-[#F5F3EF] text-base sm:text-lg leading-snug group-hover:text-[#D9AD27] transition-colors">
                            {job.title}
                          </h3>
                        </div>
                        <div className="mb-3 break-words [overflow-wrap:anywhere] font-mono-data text-[0.6rem] tracking-widest uppercase text-[#7C7C7C]">
                          {job.department}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span className="max-w-full break-words [overflow-wrap:anywhere] font-mono-data text-[0.55rem] tracking-wide uppercase px-2 py-1 bg-[rgba(135,27,26,0.2)] text-[#a82221]">
                            {job.type}
                          </span>
                          <span className="max-w-full break-words [overflow-wrap:anywhere] font-mono-data text-[0.55rem] tracking-wide uppercase px-2 py-1 border border-[rgba(217,173,39,0.15)] text-[#7C7C7C]">
                            {job.location}
                          </span>
                          <span
                            className={`font-mono-data text-[0.55rem] tracking-wide uppercase px-2 py-1 ${
                              closed ? "text-[#7C7C7C]" : "text-[#D9AD27]"
                            }`}
                          >
                            {daysUntilClose(job.closing)}
                          </span>
                        </div>
                      </div>
                      {selected?.id === job.id && (
                        <div className="min-w-0 border border-[rgba(217,173,39,0.15)] p-5 md:hidden">
                          {renderDetails(job)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="hidden min-w-0 border border-[rgba(217,173,39,0.15)] p-6 sm:p-8 min-h-64 md:block">
                {!selected ? (
                  <div className="h-full flex items-center justify-center text-[#7C7C7C] text-sm">
                    Select a position to view details
                  </div>
                ) : (
                  renderDetails(selected)
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

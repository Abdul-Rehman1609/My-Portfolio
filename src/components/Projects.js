(function () {
  const { useState, useEffect, useRef } = window.React;
  const { html } = window.UI;
  const { Icon, Reveal } = window.PortfolioComponents;

  // Dynamic animated metric value on scroll into view
  function AnimatedMetric({ value }) {
    const ref = useRef(null);
    const [display, setDisplay] = useState(value);
    const hasAnimated = useRef(false);

    useEffect(() => {
      const el = ref.current;
      if (!el || typeof IntersectionObserver === "undefined") return;

      const match = String(value).match(/^([\d,]+(?:\.\d+)?)(.*)$/);
      if (!match) return;

      const targetNum = parseFloat(match[1].replace(/,/g, ""));
      const suffix = match[2] || "";
      const decimals = match[1].includes(".") ? match[1].split(".")[1].length : 0;
      const hasCommas = match[1].includes(",");

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const duration = 900;
            const start = performance.now();

            const tick = (now) => {
              const progress = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = targetNum * eased;
              let formatted = current.toFixed(decimals);
              if (hasCommas) {
                formatted = Number(formatted).toLocaleString("en-US", {
                  minimumFractionDigits: decimals,
                  maximumFractionDigits: decimals
                });
              }
              setDisplay(`${formatted}${suffix}`);
              if (progress < 1) {
                requestAnimationFrame(tick);
              } else {
                setDisplay(value);
              }
            };
            requestAnimationFrame(tick);
            observer.disconnect();
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(el);
      return () => observer.disconnect();
    }, [value]);

    return html`<span ref=${ref}>${display}</span>`;
  }

  function ProjectCard({ project, onOpenCaseStudy }) {
    const [expanded, setExpanded] = useState(false);
    const isHardware = project.variant === "hardware";

    return html`
      <article className="minimal-card relative flex flex-col justify-between overflow-hidden rounded-2xl">
        <div
          className=${`flex items-center justify-between border-b border-[var(--border-hairline)] px-6 py-3.5 ${
            isHardware ? "bg-hardware-dots bg-[var(--bg-nested)]" : "bg-[var(--bg-nested)]"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)]">
              <${Icon} name=${isHardware ? "circuit" : "barChart"} size=${14} />
            </span>
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
              ${project.category}
            </span>
          </div>

          <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
            ${isHardware ? "RTL · FPGA" : "ML · DATA"}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="font-heading text-xl sm:text-2xl font-semibold leading-snug text-[var(--text-primary)]">
            ${project.title}
          </h3>

          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
            ${project.description}
          </p>

          <!-- Dynamic Count-Up Metric Strip -->
          <div className="mt-6 grid grid-cols-3 divide-x divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-nested)]">
            ${project.metrics.map(
              (metric, index) => html`
                <div key=${metric.label} className="p-3.5">
                  <div
                    className=${`font-heading text-lg sm:text-xl font-semibold ${
                      !isHardware && index === 0
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-primary)]"
                    }`}
                  >
                    <${AnimatedMetric} value=${metric.value} />
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[10px] sm:text-[11px] leading-tight text-[var(--text-muted)]">
                    ${metric.label}
                  </div>
                </div>
              `
            )}
          </div>

          <!-- Key Contributions -->
          <div className="mt-6">
            <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-3">
              Key Contributions
            </h4>
            <ul className="space-y-2">
              ${project.contributions.map(
                (point) => html`
                  <li key=${point} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <${Icon}
                      name="check"
                      size=${14}
                      className="mt-1 shrink-0 text-[var(--text-primary)]"
                    />
                    <span>${point}</span>
                  </li>
                `
              )}
            </ul>
          </div>

          ${expanded && project.caseStudy
            ? html`
                <div className="mt-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-nested)] p-4 space-y-2.5 text-xs sm:text-sm">
                  <div>
                    <span className="font-mono-tech text-[var(--text-primary)]">Problem: </span>
                    <span className="text-[var(--text-secondary)]">${project.caseStudy.problem}</span>
                  </div>
                  <div>
                    <span className="font-mono-tech text-[var(--text-primary)]">Approach: </span>
                    <span className="text-[var(--text-secondary)]">${project.caseStudy.approach}</span>
                  </div>
                  <div>
                    <span className="font-mono-tech text-[var(--text-primary)]">Outcome: </span>
                    <span className="text-[var(--text-primary)]">${project.caseStudy.outcome}</span>
                  </div>
                </div>
              `
            : null}

          <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
            ${project.technologies.map(
              (tech) => html`
                <span
                  key=${tech}
                  className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]"
                >
                  ${tech}
                </span>
              `
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-hairline)] pt-5">
            <button
              type="button"
              onClick=${() => setExpanded(!expanded)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
            >
              <span>${expanded ? "Hide Summary" : "Quick Summary"}</span>
            </button>

            <button
              type="button"
              onClick=${() => onOpenCaseStudy(project)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors ml-auto"
            >
              <span>Full Case Study</span>
              <${Icon} name="arrowRight" size=${13} />
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function Projects({ projects, onOpenCaseStudy }) {
    const [filter, setFilter] = useState("all");

    const filtered =
      filter === "all"
        ? projects
        : projects.filter((p) => p.variant === filter);

    return html`
      <section id="projects" className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <${Reveal}>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">
                  <span className="h-[1px] w-5 bg-[var(--border-hover)]"></span>
                  <span>04 · Featured Projects</span>
                </div>
                <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                  Selected Work
                </h2>
                <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">
                  Practical implementations spanning applied machine learning classification on global energy data and modular SystemVerilog FPGA design.
                </p>
              </div>

              <div
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 self-start lg:self-auto"
                role="tablist"
                aria-label="Filter projects by domain"
              >
                ${[
                  { id: "all", label: "All Work" },
                  { id: "ml", label: "Machine Learning" },
                  { id: "hardware", label: "Hardware / RTL" }
                ].map((tab) => {
                  const active = filter === tab.id;
                  return html`
                    <button
                      key=${tab.id}
                      type="button"
                      role="tab"
                      aria-selected=${active}
                      onClick=${() => setFilter(tab.id)}
                      className=${`rounded-lg px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                        active
                          ? "bg-[var(--bg-nested)] text-[var(--text-primary)] border border-[var(--border-hover)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent"
                      }`}
                    >
                      ${tab.label}
                    </button>
                  `;
                })}
              </div>
            </div>
          <//>

          <div className=${`grid grid-cols-1 gap-8 ${filtered.length > 1 ? "lg:grid-cols-2" : "max-w-2xl"}`}>
            ${filtered.map(
              (project) => html`
                <${ProjectCard}
                  key=${project.id}
                  project=${project}
                  onOpenCaseStudy=${onOpenCaseStudy}
                />
              `
            )}
          </div>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.Projects = Projects;
})();

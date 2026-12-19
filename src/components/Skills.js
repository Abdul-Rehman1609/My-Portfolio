(function () {
  const { useState } = window.React;
  const { html } = window.UI;
  const { Icon, Reveal } = window.PortfolioComponents;

  const LEVEL_META = {
    practical: {
      label: "Practical",
      dotClass: "bg-[var(--text-primary)]",
      textClass: "text-[var(--text-primary)]"
    },
    foundational: {
      label: "Foundational",
      dotClass: "bg-[var(--text-muted)]",
      textClass: "text-[var(--text-secondary)]"
    },
    learning: {
      label: "Learning",
      dotClass: "bg-[var(--accent)]",
      textClass: "text-[var(--text-secondary)]"
    }
  };

  const FILTERS = [
    { id: "all", label: "All Skills" },
    { id: "practical", label: "Practical" },
    { id: "foundational", label: "Foundational" },
    { id: "learning", label: "Learning" }
  ];

  function Skills({ skillCategories }) {
    const [activeFilter, setActiveFilter] = useState("all");

    const filteredCategories = skillCategories
      .map((cat) => ({
        ...cat,
        skills:
          activeFilter === "all"
            ? cat.skills
            : cat.skills.filter((s) => s.level === activeFilter)
      }))
      .filter((cat) => cat.skills.length > 0);

    return html`
      <section id="skills" className="border-b border-[var(--border-hairline)] bg-[var(--bg-band)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <${Reveal}>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">
                  <span className="h-[1px] w-5 bg-[var(--border-hover)]"></span>
                  <span>03 · Technical Skills</span>
                </div>
                <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                  Core Competencies & Foundations
                </h2>
                <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">
                  Filter by proficiency tier to distinguish applied skills from coursework foundations and active learning tracks.
                </p>
              </div>

              <!-- Dynamic Filter Tabs -->
              <div
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 self-start lg:self-auto"
                role="tablist"
                aria-label="Filter technical skills by level"
              >
                ${FILTERS.map((f) => {
                  const active = activeFilter === f.id;
                  return html`
                    <button
                      key=${f.id}
                      type="button"
                      role="tab"
                      aria-selected=${active}
                      onClick=${() => setActiveFilter(f.id)}
                      className=${`rounded-lg px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                        active
                          ? "bg-[var(--bg-nested)] text-[var(--text-primary)] border border-[var(--border-hover)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent"
                      }`}
                    >
                      ${f.label}
                    </button>
                  `;
                })}
              </div>
            </div>
          <//>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            ${filteredCategories.map(
              (category) => html`
                <div key=${category.title} className="minimal-card h-full rounded-xl p-6">
                  <div className="flex items-start justify-between gap-3.5 mb-5">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] text-[var(--text-primary)]">
                        <${Icon} name=${category.icon} size=${17} />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-medium text-[var(--text-primary)]">
                          ${category.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                          ${category.description}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      ${category.skills.length}
                    </span>
                  </div>

                  <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                    ${category.skills.map((skill) => {
                      const meta = LEVEL_META[skill.level] || LEVEL_META.foundational;
                      return html`
                        <div
                          key=${skill.name}
                          className="flex items-center justify-between gap-3 py-2.5"
                        >
                          <span className="text-sm text-[var(--text-primary)]">
                            ${skill.name}
                          </span>
                          <span className=${`inline-flex shrink-0 items-center gap-1.5 font-mono-tech text-[11px] ${meta.textClass}`}>
                            <span className=${`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}></span>
                            ${meta.label}
                          </span>
                        </div>
                      `;
                    })}
                  </div>
                </div>
              `
            )}
          </div>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.Skills = Skills;
})();

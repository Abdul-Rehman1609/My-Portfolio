(function () {
  const { html } = window.UI;
  const { Icon, SectionHeader, Reveal } = window.PortfolioComponents;

  function Experience({ experience }) {
    return html`
      <section id="experience" className="border-b border-[var(--border-hairline)] bg-[var(--bg-band)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <${Reveal}>
            <${SectionHeader}
              label="05 · Professional Experience"
              title="Practical & Teaching Experience"
              subtitle="Hands-on programming internship experience paired with foundational teaching and communication practice."
            />
          <//>

          <div className="relative pl-6 sm:pl-8 border-l border-[var(--border-hairline)] space-y-6 max-w-4xl">
            ${experience.map(
              (exp, idx) => html`
                <${Reveal} key=${exp.role} delay=${idx * 70}>
                  <div className="relative">
                    <span className="absolute -left-[29px] sm:-left-[37px] top-6 h-2.5 w-2.5 rounded-full border border-[var(--border-hover)] bg-[var(--bg-band)]"></span>

                    <div className="minimal-card rounded-xl p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                            <${Icon} name="briefcase" size=${13} className="text-[var(--text-secondary)]" />
                            <span>${exp.type}</span>
                          </div>
                          <h3 className="font-heading text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                            ${exp.organization} — ${exp.role}
                          </h3>
                        </div>

                        <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-3 py-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                          ${exp.period}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2">
                        ${exp.highlights.map(
                          (item) => html`
                            <li key=${item} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                              <${Icon}
                                name="check"
                                size=${14}
                                className="mt-1 shrink-0 text-[var(--text-primary)]"
                              />
                              <span>${item}</span>
                            </li>
                          `
                        )}
                      </ul>
                    </div>
                  </div>
                <//>
              `
            )}
          </div>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.Experience = Experience;
})();

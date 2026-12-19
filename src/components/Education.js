(function () {
  const { html } = window.UI;
  const { Icon, SectionHeader, Reveal } = window.PortfolioComponents;

  function Education({ education }) {
    return html`
      <section id="education" className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <${Reveal}>
            <${SectionHeader}
              label="02 · Education"
              title="Academic Foundation"
              subtitle="Formal academic progression leading into specialized Artificial Intelligence engineering studies."
            />
          <//>

          <div className="relative pl-6 sm:pl-8 border-l border-[var(--border-hairline)] space-y-6 max-w-4xl">
            ${education.map(
              (item, idx) => html`
                <${Reveal} key=${item.institution} delay=${idx * 70}>
                  <div className="relative">
                    <span
                      className=${`absolute -left-[29px] sm:-left-[37px] top-6 h-2.5 w-2.5 rounded-full border ${
                        item.current
                          ? "border-[var(--accent)] bg-[var(--accent)]"
                          : "border-[var(--border-hover)] bg-[var(--bg-canvas)]"
                      }`}
                    ></span>

                    <div className="minimal-card rounded-xl p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                            <${Icon} name="graduationCap" size=${14} className="text-[var(--text-secondary)]" />
                            <span>${item.status}</span>
                          </div>
                          <h3 className="font-heading text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                            ${item.institution}
                          </h3>
                          <p className="mt-1 text-sm sm:text-base font-medium text-[var(--text-secondary)]">
                            ${item.degree}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          ${item.campus
                            ? html`
                                <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-2.5 py-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                                  ${item.campus}
                                </span>
                              `
                            : null}
                          ${item.duration
                            ? html`
                                <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-2.5 py-1 font-mono-tech text-xs text-[var(--text-primary)]">
                                  ${item.duration}
                                </span>
                              `
                            : null}
                        </div>
                      </div>

                      ${item.note
                        ? html`
                            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                              ${item.note}
                            </p>
                          `
                        : null}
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

  window.PortfolioComponents.Education = Education;
})();

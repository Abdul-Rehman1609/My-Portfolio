(function () {
  const { html } = window.UI;
  const { Icon, SectionHeader, Reveal } = window.PortfolioComponents;

  function Services({ services }) {
    return html`
      <section id="services" className="border-b border-[var(--border-hairline)] bg-[var(--bg-band)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <${Reveal}>
            <${SectionHeader}
              label="07 · Services"
              title="How I Can Contribute"
              subtitle="Focused, practical support for academic collaborations, early-stage projects, data workflows, and Python automation."
            />
          <//>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            ${services.map(
              (service, idx) => html`
                <${Reveal} key=${service.title} delay=${idx * 60}>
                  <div className="minimal-card flex h-full flex-col rounded-xl p-6">
                    <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] text-[var(--text-primary)]">
                      <${Icon} name=${service.icon} size=${17} />
                    </div>

                    <h3 className="font-heading text-base font-semibold text-[var(--text-primary)]">
                      ${service.title}
                    </h3>

                    <ul className="mt-4 space-y-2.5 flex-1">
                      ${service.items.map(
                        (item) => html`
                          <li key=${item} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-muted)]"></span>
                            <span>${item}</span>
                          </li>
                        `
                      )}
                    </ul>
                  </div>
                <//>
              `
            )}
          </div>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.Services = Services;
})();

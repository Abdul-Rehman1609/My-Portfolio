(function () {
  const { html } = window.UI;
  const { Icon, SectionHeader, Reveal } = window.PortfolioComponents;

  function About({ about }) {
    return html`
      <section id="about" className="border-b border-[var(--border-hairline)] bg-[var(--bg-band)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <${Reveal}>
            <${SectionHeader}
              label="01 · About Me"
              title=${about.heading}
              subtitle="Bridging analytical foundations in Artificial Intelligence with practical software and hardware experimentation."
            />
          <//>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5 max-w-2xl">
              ${about.paragraphs.map(
                (paragraph, idx) => html`
                  <${Reveal} key=${idx} delay=${idx * 50}>
                    <p className="text-base leading-[1.8] text-[var(--text-secondary)]">
                      ${paragraph}
                    </p>
                  <//>
                `
              )}
            </div>

            <div className="lg:col-span-5 space-y-3.5 self-start">
              ${about.highlights.map(
                (item, idx) => html`
                  <${Reveal} key=${item.title} delay=${idx * 70}>
                    <div className="minimal-card rounded-xl p-5">
                      <div className="flex items-start gap-4">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] text-[var(--text-primary)]">
                          <${Icon} name=${item.icon} size=${16} />
                        </div>
                        <div>
                          <h3 className="font-heading text-base font-medium text-[var(--text-primary)]">
                            ${item.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                            ${item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  <//>
                `
              )}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.About = About;
})();

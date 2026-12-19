(function () {
  const { useState } = window.React;
  const { html } = window.UI;
  const { SectionHeader, Reveal } = window.PortfolioComponents;

  function CareerInterests({ careerInterests }) {
    const [selectedTag, setSelectedTag] = useState(careerInterests.topics[0]?.tag || "01");
    const activeTopic =
      careerInterests.topics.find((t) => t.tag === selectedTag) || careerInterests.topics[0];

    return html`
      <section
        id="interests"
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <${Reveal}>
            <${SectionHeader}
              label="08 · Learning & Career Roadmap"
              title=${careerInterests.heading}
              subtitle=${careerInterests.disclaimer}
            />
          <//>

          <!-- Interactive Focus Bar -->
          ${activeTopic
            ? html`
                <div className="mb-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent)]">
                      Track ${activeTopic.tag} · Active Exploration
                    </span>
                    <p className="mt-1 font-heading text-base font-semibold text-[var(--text-primary)]">
                      ${activeTopic.name}
                    </p>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] max-w-xl">
                    ${activeTopic.summary}
                  </p>
                </div>
              `
            : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            ${careerInterests.topics.map(
              (topic, idx) => {
                const isSelected = topic.tag === selectedTag;
                return html`
                  <${Reveal} key=${topic.name} delay=${idx * 40}>
                    <button
                      type="button"
                      onClick=${() => setSelectedTag(topic.tag)}
                      className=${`minimal-card w-full h-full text-left rounded-xl p-5 ${
                        isSelected ? "border-[var(--border-hover)] ring-1 ring-[var(--border-hover)]" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                          ${topic.tag}
                        </span>
                        <span
                          className=${`rounded border px-2 py-0.5 font-mono-tech text-[10px] ${
                            isSelected
                              ? "border-[var(--border-hover)] bg-[var(--bg-nested)] text-[var(--accent)]"
                              : "border-[var(--border-hairline)] bg-[var(--bg-nested)] text-[var(--text-muted)]"
                          }`}
                        >
                          EXPLORING
                        </span>
                      </div>

                      <h3 className="font-heading text-base font-medium text-[var(--text-primary)]">
                        ${topic.name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        ${topic.summary}
                      </p>
                    </button>
                  <//>
                `;
              }
            )}
          </div>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.CareerInterests = CareerInterests;
})();

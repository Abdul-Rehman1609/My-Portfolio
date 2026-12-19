(function () {
  const { useState } = window.React;
  const { html } = window.UI;
  const { Icon, Reveal } = window.PortfolioComponents;

  const ISSUER_FILTERS = [
    { id: "all", label: "All (6)" },
    { id: "google", label: "Google" },
    { id: "anthropic", label: "Anthropic" },
    { id: "codealpha", label: "CodeAlpha" }
  ];

  function Certifications({ certifications, onViewCertificate }) {
    const [issuerFilter, setIssuerFilter] = useState("all");

    const filtered = certifications.filter((cert) => {
      if (issuerFilter === "all") return true;
      const iss = cert.issuer.toLowerCase();
      return iss.includes(issuerFilter);
    });

    return html`
      <section
        id="certifications"
        className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <${Reveal}>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">
                  <span className="h-[1px] w-5 bg-[var(--border-hover)]"></span>
                  <span>06 · Certifications</span>
                </div>
                <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                  Verified Learning & Credentials
                </h2>
                <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">
                  Completed coursework and internship credentials across Artificial Intelligence, prompt fluency, and Python programming.
                </p>
              </div>

              <div
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 self-start lg:self-auto"
                role="tablist"
                aria-label="Filter certifications by issuer"
              >
                ${ISSUER_FILTERS.map((f) => {
                  const active = issuerFilter === f.id;
                  return html`
                    <button
                      key=${f.id}
                      type="button"
                      role="tab"
                      aria-selected=${active}
                      onClick=${() => setIssuerFilter(f.id)}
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

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            ${filtered.map(
              (cert) => html`
                <div key=${cert.id} className="minimal-card flex h-full flex-col justify-between rounded-xl p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-nested)] text-[var(--text-primary)]">
                        <${Icon}
                          name=${cert.fileType === "pdf" ? "fileText" : "award"}
                          size=${15}
                        />
                      </div>
                      <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-2 py-0.5 font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                        ${cert.fileType === "pdf" ? "PDF" : "IMAGE"}
                      </span>
                    </div>

                    <h3 className="font-heading text-base font-semibold leading-snug text-[var(--text-primary)]">
                      ${cert.title}
                    </h3>

                    <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                      ${cert.issuer}
                    </p>

                    ${cert.collaborators
                      ? html`
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                            Collaborators: ${cert.collaborators}
                          </p>
                        `
                      : null}

                    <div className="mt-3 font-mono-tech text-xs text-[var(--text-muted)]">
                      ${cert.date}
                    </div>

                    ${cert.verifyNote
                      ? html`
                          <p className="mt-2 text-[11px] leading-snug text-[var(--text-muted)]">
                            ${cert.verifyNote}
                          </p>
                        `
                      : null}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-4">
                    <button
                      type="button"
                      onClick=${() => onViewCertificate(cert)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
                    >
                      <${Icon} name="eye" size=${13} className="text-[var(--text-muted)]" />
                      <span>View Certificate</span>
                    </button>

                    ${cert.verifyUrl
                      ? html`
                          <a
                            href=${cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] transition-colors"
                          >
                            <span>Verify</span>
                            <${Icon} name="externalLink" size=${12} />
                          </a>
                        `
                      : null}
                  </div>
                </div>
              `
            )}
          </div>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.Certifications = Certifications;
})();

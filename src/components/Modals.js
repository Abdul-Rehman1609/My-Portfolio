(function () {
  const { useState, useEffect } = window.React;
  const { html } = window.UI;
  const { Icon } = window.PortfolioComponents;

  function ModalShell({ title, subtitle, onClose, children, maxWidth = "max-w-3xl" }) {
    useEffect(() => {
      const onKey = (e) => {
        if (e.key === "Escape") onClose();
      };
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", onKey);
        document.body.style.overflow = "";
      };
    }, [onClose]);

    return html`
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        onClick=${onClose}
      >
        <div
          className=${`w-full ${maxWidth} overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl`}
          onClick=${(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-nested)] px-6 py-4">
            <div>
              <h3 className="font-heading text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                ${title}
              </h3>
              ${subtitle
                ? html`<p className="mt-0.5 text-xs sm:text-sm text-[var(--text-secondary)]">${subtitle}</p>`
                : null}
            </div>
            <button
              type="button"
              onClick=${onClose}
              aria-label="Close modal"
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] transition-colors"
            >
              <${Icon} name="x" size=${17} />
            </button>
          </div>
          <div className="max-h-[78vh] overflow-y-auto p-6">${children}</div>
        </div>
      </div>
    `;
  }

  function CertificateModal({ cert, onClose }) {
    const [imgIndex, setImgIndex] = useState(0);
    const [imgFailed, setImgFailed] = useState(false);

    useEffect(() => {
      setImgIndex(0);
      setImgFailed(false);
    }, [cert]);

    if (!cert) return null;

    const imageCandidates = [cert.filePath, ...(cert.altFilePaths || [])];
    const activeImageSrc = imageCandidates[imgIndex] || cert.filePath;

    const handleImageError = () => {
      if (imgIndex + 1 < imageCandidates.length) {
        setImgIndex(imgIndex + 1);
      } else {
        setImgFailed(true);
      }
    };

    return html`
      <${ModalShell}
        title=${cert.title}
        subtitle=${`${cert.issuer} · ${cert.date}`}
        onClose=${onClose}
      >
        <div className="space-y-4">
          ${cert.fileType === "pdf"
            ? html`
                <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-nested)]">
                  <iframe
                    src=${cert.filePath}
                    title=${`${cert.title} PDF Preview`}
                    className="h-[440px] w-full"
                  ></iframe>
                </div>
              `
            : imgFailed
            ? html`
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-nested)] p-10 text-center">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                    <${Icon} name="award" size=${20} />
                  </div>
                  <p className="font-heading text-base font-medium text-[var(--text-primary)]">
                    Certificate Preview Unavailable
                  </p>
                  <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
                    Expected file: <code className="font-mono-tech text-[var(--text-primary)]">${cert.filePath}</code>
                  </p>
                </div>
              `
            : html`
                <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-nested)] p-2">
                  <img
                    src=${activeImageSrc}
                    alt=${`${cert.title} Certificate`}
                    onError=${handleImageError}
                    className="mx-auto max-h-[460px] w-auto rounded-lg object-contain"
                  />
                </div>
              `}

          ${cert.collaborators
            ? html`
                <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-3 text-xs text-[var(--text-secondary)]">
                  <span className="font-mono-tech text-[var(--text-primary)]">Collaborating Institutions: </span>
                  ${cert.collaborators}
                </div>
              `
            : null}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href=${cert.fileType === "pdf" ? cert.filePath : activeImageSrc}
                download=${cert.fileName}
                style=${{ backgroundColor: "var(--cta-bg)", color: "var(--cta-text)" }}
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <${Icon} name="download" size=${14} />
                <span>Download File</span>
              </a>

              ${cert.verifyUrl
                ? html`
                    <a
                      href=${cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
                    >
                      <span>Verify Credential</span>
                      <${Icon} name="externalLink" size=${13} className="text-[var(--text-secondary)]" />
                    </a>
                  `
                : null}
            </div>

            ${cert.verifyNote
              ? html`<span className="text-xs text-[var(--text-muted)]">${cert.verifyNote}</span>`
              : null}
          </div>
        </div>
      <//>
    `;
  }

  function CaseStudyModal({ project, onClose }) {
    if (!project) return null;

    return html`
      <${ModalShell}
        title=${project.title}
        subtitle=${project.category}
        onClose=${onClose}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-3 divide-x divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-nested)]">
            ${project.metrics.map(
              (metric) => html`
                <div key=${metric.label} className="p-4">
                  <div className="font-heading text-xl font-semibold text-[var(--text-primary)]">
                    ${metric.value}
                  </div>
                  <div className="mt-1 font-mono-tech text-xs text-[var(--text-muted)]">
                    ${metric.label}
                  </div>
                </div>
              `
            )}
          </div>

          <div className="space-y-4 text-sm leading-relaxed">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-nested)] p-4">
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Problem Context
              </div>
              <p className="text-[var(--text-secondary)]">${project.caseStudy.problem}</p>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-nested)] p-4">
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Technical Approach
              </div>
              <p className="text-[var(--text-secondary)]">${project.caseStudy.approach}</p>
            </div>

            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-nested)] p-4">
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Result & Validation
              </div>
              <p className="text-[var(--text-primary)]">${project.caseStudy.outcome}</p>
            </div>
          </div>

          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
              Technologies Used
            </div>
            <div className="flex flex-wrap gap-2">
              ${project.technologies.map(
                (tech) => html`
                  <span
                    key=${tech}
                    className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-3 py-1 font-mono-tech text-xs text-[var(--text-secondary)]"
                  >
                    ${tech}
                  </span>
                `
              )}
            </div>
          </div>
        </div>
      <//>
    `;
  }

  function NoticeModal({ notice, onClose }) {
    if (!notice) return null;

    return html`
      <${ModalShell}
        title=${notice.title}
        onClose=${onClose}
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">${notice.message}</p>
          <div className="flex justify-end">
            <button
              type="button"
              onClick=${onClose}
              style=${{ backgroundColor: "var(--cta-bg)", color: "var(--cta-text)" }}
              className="rounded-lg px-4 py-2 text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Got it
            </button>
          </div>
        </div>
      <//>
    `;
  }

  function EmailModal({ open, profile, draft, onClose }) {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
      setCopied(false);
    }, [open]);

    if (!open || !profile) return null;

    const subject = draft && draft.subject ? draft.subject : "Portfolio Inquiry";
    const body = draft && draft.body ? draft.body : "";
    const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}${
      body ? `&body=${encodeURIComponent(body)}` : ""
    }`;
    const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profile.email
    )}&su=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

    const handleCopy = () => {
      const textToCopy = body ? `${profile.email}\n\nSubject: ${subject}\n\n${body}` : profile.email;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        });
      }
    };

    return html`
      <${ModalShell}
        title="Send an Email"
        subtitle=${`Direct contact · ${profile.email}`}
        onClose=${onClose}
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-3">
            <div className="min-w-0">
              <div className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                Recipient Email
              </div>
              <div className="truncate text-sm font-medium text-[var(--text-primary)]">
                ${profile.email}
              </div>
            </div>
            <button
              type="button"
              onClick=${handleCopy}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
            >
              <${Icon} name=${copied ? "check" : "copy"} size=${13} />
              <span>${copied ? "Copied!" : body ? "Copy Draft" : "Copy Email"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            <a
              href=${gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              style=${{ backgroundColor: "var(--cta-bg)", color: "var(--cta-text)" }}
              className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <${Icon} name="mail" size=${15} />
              <span>Compose in Gmail (Web)</span>
              <${Icon} name="externalLink" size=${13} />
            </a>

            <a
              href=${mailtoHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
            >
              <${Icon} name="send" size=${14} className="text-[var(--text-secondary)]" />
              <span>Open Default Mail App</span>
            </a>

            <a
              href="#contact"
              onClick=${onClose}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-transparent px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <span>Go to Contact Form</span>
              <${Icon} name="arrowRight" size=${13} />
            </a>
          </div>
        </div>
      <//>
    `;
  }

  window.PortfolioComponents.CertificateModal = CertificateModal;
  window.PortfolioComponents.CaseStudyModal = CaseStudyModal;
  window.PortfolioComponents.NoticeModal = NoticeModal;
  window.PortfolioComponents.EmailModal = EmailModal;
})();

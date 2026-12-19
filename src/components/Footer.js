(function () {
  const { html } = window.UI;
  const { Icon } = window.PortfolioComponents;

  function Footer({ profile, onOpenEmail }) {
    return html`
      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
          <p className="text-center text-sm text-[var(--text-muted)] sm:text-left">
            Designed & Built by Abdul Rehman | Exploring the Future of AI.
          </p>

          <div className="flex items-center gap-5 text-xs text-[var(--text-secondary)]">
            <button
              type="button"
              onClick=${() => onOpenEmail && onOpenEmail(null)}
              className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
            >
              <${Icon} name="mail" size=${13} />
              <span>${profile.email}</span>
            </button>
            <a
              href=${profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
            >
              <${Icon} name="linkedin" size=${13} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </footer>
    `;
  }

  window.PortfolioComponents.Footer = Footer;
})();

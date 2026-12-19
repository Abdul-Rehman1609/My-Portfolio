(function () {
  const { useState, useEffect } = window.React;
  const { html } = window.UI;
  const { Icon } = window.PortfolioComponents;

  function Navbar({ activeSection, navLinks, profile, theme, onToggleTheme, onOpenEmail }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
      const onScroll = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct =
          docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
        setScrollProgress(pct);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return html`
      <header
        style=${{ backgroundColor: "var(--nav-bg)" }}
        className="sticky top-0 z-50 border-b border-[var(--border-hairline)] backdrop-blur-md transition-colors duration-200"
      >
        <div
          className="h-[2px] bg-[var(--accent)] transition-[width] duration-75"
          style=${{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        ></div>

        <nav
          className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8 h-16"
          aria-label="Primary Navigation"
        >
          <a
            href="#home"
            className="flex items-center gap-2.5 group"
            aria-label="Abdul Rehman Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] font-mono-tech text-xs font-semibold text-[var(--text-primary)] group-hover:border-[var(--border-hover)] transition-colors">
              ${profile.initials}
            </span>
            <span className="font-heading text-sm sm:text-base font-semibold tracking-tight text-[var(--text-primary)]">
              ${profile.name}
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            ${navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return html`
                <a
                  key=${link.id}
                  href=${`#${link.id}`}
                  className=${`px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
                    isActive
                      ? "text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-hairline)] shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent"
                  }`}
                >
                  ${link.label}
                </a>
              `;
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick=${onToggleTheme}
              title=${theme === "graphite" ? "Switch to Light Gray mode" : "Switch to Slate Gray mode"}
              aria-label="Toggle color theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] transition-colors"
            >
              <${Icon} name=${theme === "graphite" ? "sun" : "moon"} size=${15} />
            </button>

            <button
              type="button"
              onClick=${() => onOpenEmail && onOpenEmail(null)}
              className="hidden sm:inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] transition-colors"
            >
              <${Icon} name="mail" size=${13} className="text-[var(--text-muted)]" />
              <span>Email</span>
            </button>

            <button
              type="button"
              onClick=${() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2 text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
              aria-label=${mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded=${mobileOpen}
            >
              <${Icon} name=${mobileOpen ? "x" : "menu"} size=${18} />
            </button>
          </div>
        </nav>

        ${mobileOpen
          ? html`
              <div className="lg:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4">
                <div className="flex flex-col gap-1">
                  ${navLinks.map((link) => {
                    const isActive = activeSection === link.id;
                    return html`
                      <a
                        key=${link.id}
                        href=${`#${link.id}`}
                        onClick=${() => setMobileOpen(false)}
                        className=${`px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                          isActive
                            ? "text-[var(--text-primary)] bg-[var(--bg-surface)] border border-[var(--border-hairline)]"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                        }`}
                      >
                        ${link.label}
                      </a>
                    `;
                  })}
                </div>
              </div>
            `
          : null}
      </header>
    `;
  }

  window.PortfolioComponents.Navbar = Navbar;
})();

(function () {
  const { useState, useEffect } = window.React;
  const { html } = window.UI;
  const { Icon } = window.PortfolioComponents;

  function ScrollToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const onScroll = () => setVisible(window.scrollY > 420);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener("scroll", onScroll);
    }, []);

    if (!visible) return null;

    return html`
      <button
        type="button"
        onClick=${() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] shadow-lg hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] transition-colors"
      >
        <${Icon} name="arrowUp" size=${17} />
      </button>
    `;
  }

  window.PortfolioComponents.ScrollToTop = ScrollToTop;
})();

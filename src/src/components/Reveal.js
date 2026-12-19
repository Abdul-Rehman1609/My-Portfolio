(function () {
  const { useEffect, useRef, useState } = window.React;
  const { html } = window.UI;

  function Reveal({ children, delay = 0, className = "" }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      if (typeof IntersectionObserver === "undefined") {
        setVisible(true);
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisible(true);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
      );

      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    return html`
      <div
        ref=${ref}
        style=${{ transitionDelay: `${delay}ms` }}
        className=${`reveal-base ${visible ? "is-visible" : ""} ${className}`}
      >
        ${children}
      </div>
    `;
  }

  window.PortfolioComponents.Reveal = Reveal;
})();

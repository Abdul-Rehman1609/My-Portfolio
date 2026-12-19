(function () {
  const { html } = window.UI;

  const ICON_PATHS = {
    cpu: [
      { tag: "rect", attrs: { width: "16", height: "16", x: "4", y: "4", rx: "2" } },
      { tag: "rect", attrs: { width: "6", height: "6", x: "9", y: "9", rx: "1" } },
      { tag: "path", attrs: { d: "M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" } }
    ],
    target: [
      { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
      { tag: "circle", attrs: { cx: "12", cy: "12", r: "6" } },
      { tag: "circle", attrs: { cx: "12", cy: "12", r: "2" } }
    ],
    circuit: [
      { tag: "rect", attrs: { width: "18", height: "18", x: "3", y: "3", rx: "2" } },
      { tag: "path", attrs: { d: "M11 9h4a2 2 0 0 0 2-2V3M7 21v-4a2 2 0 0 1 2-2h4" } },
      { tag: "circle", attrs: { cx: "9", cy: "9", r: "2" } },
      { tag: "circle", attrs: { cx: "15", cy: "15", r: "2" } }
    ],
    database: [
      { tag: "ellipse", attrs: { cx: "12", cy: "5", rx: "9", ry: "3" } },
      { tag: "path", attrs: { d: "M3 5v14a9 3 0 0 0 18 0V5" } },
      { tag: "path", attrs: { d: "M3 12a9 3 0 0 0 18 0" } }
    ],
    code: [
      { tag: "polyline", attrs: { points: "16 18 22 12 16 6" } },
      { tag: "polyline", attrs: { points: "8 6 2 12 8 18" } }
    ],
    brain: [
      { tag: "path", attrs: { d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" } },
      { tag: "path", attrs: { d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" } },
      { tag: "path", attrs: { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" } }
    ],
    users: [
      { tag: "path", attrs: { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" } },
      { tag: "circle", attrs: { cx: "9", cy: "7", r: "4" } },
      { tag: "path", attrs: { d: "M22 21v-2a4 4 0 0 0-3-3.87" } },
      { tag: "path", attrs: { d: "M16 3.13a4 4 0 0 1 0 7.75" } }
    ],
    barChart: [
      { tag: "line", attrs: { x1: "12", x2: "12", y1: "20", y2: "10" } },
      { tag: "line", attrs: { x1: "18", x2: "18", y1: "20", y2: "4" } },
      { tag: "line", attrs: { x1: "6", x2: "6", y1: "20", y2: "16" } }
    ],
    sparkles: [
      { tag: "path", attrs: { d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" } }
    ],
    terminal: [
      { tag: "polyline", attrs: { points: "4 17 10 11 4 5" } },
      { tag: "line", attrs: { x1: "12", x2: "20", y1: "19", y2: "19" } }
    ],
    github: [
      { tag: "path", attrs: { d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" } },
      { tag: "path", attrs: { d: "M9 18c-4.51 2-5-2-7-2" } }
    ],
    linkedin: [
      { tag: "path", attrs: { d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" } },
      { tag: "rect", attrs: { width: "4", height: "12", x: "2", y: "9" } },
      { tag: "circle", attrs: { cx: "4", cy: "4", r: "2" } }
    ],
    mail: [
      { tag: "rect", attrs: { width: "20", height: "16", x: "2", y: "4", rx: "2" } },
      { tag: "path", attrs: { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" } }
    ],
    phone: [
      { tag: "path", attrs: { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" } }
    ],
    download: [
      { tag: "path", attrs: { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" } },
      { tag: "polyline", attrs: { points: "7 10 12 15 17 10" } },
      { tag: "line", attrs: { x1: "12", x2: "12", y1: "15", y2: "3" } }
    ],
    externalLink: [
      { tag: "path", attrs: { d: "M15 3h6v6" } },
      { tag: "path", attrs: { d: "M10 14 21 3" } },
      { tag: "path", attrs: { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" } }
    ],
    arrowUp: [
      { tag: "path", attrs: { d: "m5 12 7-7 7 7" } },
      { tag: "path", attrs: { d: "M12 19V5" } }
    ],
    arrowRight: [
      { tag: "path", attrs: { d: "M5 12h14" } },
      { tag: "path", attrs: { d: "m12 5 7 7-7 7" } }
    ],
    chevronDown: [
      { tag: "path", attrs: { d: "m6 9 6 6 6-6" } }
    ],
    award: [
      { tag: "circle", attrs: { cx: "12", cy: "8", r: "6" } },
      { tag: "path", attrs: { d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" } }
    ],
    fileText: [
      { tag: "path", attrs: { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" } },
      { tag: "path", attrs: { d: "M14 2v4a2 2 0 0 0 2 2h4" } },
      { tag: "path", attrs: { d: "M10 9H8M16 13H8M16 17H8" } }
    ],
    eye: [
      { tag: "path", attrs: { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" } },
      { tag: "circle", attrs: { cx: "12", cy: "12", r: "3" } }
    ],
    x: [
      { tag: "path", attrs: { d: "M18 6 6 18" } },
      { tag: "path", attrs: { d: "m6 6 12 12" } }
    ],
    menu: [
      { tag: "line", attrs: { x1: "4", x2: "20", y1: "12", y2: "12" } },
      { tag: "line", attrs: { x1: "4", x2: "20", y1: "6", y2: "6" } },
      { tag: "line", attrs: { x1: "4", x2: "20", y1: "18", y2: "18" } }
    ],
    check: [
      { tag: "polyline", attrs: { points: "20 6 9 17 4 12" } }
    ],
    compass: [
      { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
      { tag: "polygon", attrs: { points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" } }
    ],
    graduationCap: [
      { tag: "path", attrs: { d: "M22 10v6M2 10l10-5 10 5-10 5z" } },
      { tag: "path", attrs: { d: "M6 12v5c3 3 9 3 12 0v-5" } }
    ],
    briefcase: [
      { tag: "rect", attrs: { width: "20", height: "14", x: "2", y: "7", rx: "2", ry: "2" } },
      { tag: "path", attrs: { d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" } }
    ],
    send: [
      { tag: "path", attrs: { d: "m22 2-7 20-4-9-9-4Z" } },
      { tag: "path", attrs: { d: "M22 2 11 13" } }
    ],
    copy: [
      { tag: "rect", attrs: { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" } },
      { tag: "path", attrs: { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" } }
    ],
    info: [
      { tag: "circle", attrs: { cx: "12", cy: "12", r: "10" } },
      { tag: "path", attrs: { d: "M12 16v-4" } },
      { tag: "path", attrs: { d: "M12 8h.01" } }
    ],
    layers: [
      { tag: "path", attrs: { d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" } },
      { tag: "path", attrs: { d: "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" } },
      { tag: "path", attrs: { d: "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" } }
    ],
    sun: [
      { tag: "circle", attrs: { cx: "12", cy: "12", r: "4" } },
      { tag: "path", attrs: { d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" } }
    ],
    moon: [
      { tag: "path", attrs: { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" } }
    ]
  };

  function Icon({ name, size = 18, className = "" }) {
    const shapes = ICON_PATHS[name] || ICON_PATHS.info;
    return html`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width=${size}
        height=${size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className=${className}
        aria-hidden="true"
      >
        ${shapes.map((shape, index) =>
          window.React.createElement(shape.tag, { key: index, ...shape.attrs })
        )}
      </svg>
    `;
  }

  function SectionHeader({ label, title, subtitle }) {
    return html`
      <div className="mb-11 max-w-2xl">
        <div className="inline-flex items-center gap-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">
          <span className="h-[1px] w-5 bg-[var(--border-hover)]"></span>
          <span>${label}</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
          ${title}
        </h2>
        ${subtitle
          ? html`<p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">${subtitle}</p>`
          : null}
      </div>
    `;
  }

  window.PortfolioComponents.Icon = Icon;
  window.PortfolioComponents.SectionHeader = SectionHeader;
})();

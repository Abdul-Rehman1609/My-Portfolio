(function () {
  const { useState, useEffect, useRef } = window.React;
  const { html } = window.UI;
  const { Icon, NeuralCanvas } = window.PortfolioComponents;

  const FOCUS_PHRASES = [
    "Machine Learning & Data Analysis",
    "NLP & Intelligent Systems",
    "Python & Hardware Integration"
  ];

  function Hero({ profile, theme, onOpenNotice }) {
    const heroRef = useRef(null);
    const bgBaseLayerRef = useRef(null);
    const bgVividLayerRef = useRef(null);
    const bgVividClipRef = useRef(null);
    const lensCanvasRef = useRef(null);

    const [candidateIndex, setCandidateIndex] = useState(0);
    const [usingFallback, setUsingFallback] = useState(false);

    const targetRef = useRef({ x: 760, y: 260, active: false });
    const currentRef = useRef({ x: 760, y: 260 });

    // Dynamic rotating focus subtitle
    const [phraseIdx, setPhraseIdx] = useState(0);
    const [charCount, setCharCount] = useState(FOCUS_PHRASES[0].length);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
      const prefersReduced =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const current = FOCUS_PHRASES[phraseIdx];
      let timeout;

      if (!deleting && charCount < current.length) {
        timeout = setTimeout(() => setCharCount((c) => c + 1), 40);
      } else if (!deleting && charCount === current.length) {
        timeout = setTimeout(() => setDeleting(true), 2000);
      } else if (deleting && charCount > 0) {
        timeout = setTimeout(() => setCharCount((c) => c - 1), 22);
      } else if (deleting && charCount === 0) {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % FOCUS_PHRASES.length);
      }

      return () => clearTimeout(timeout);
    }, [charCount, deleting, phraseIdx]);

    // Full-bleed background portrait: optical parallax illusion + interactive neural lens
    useEffect(() => {
      const hero = heroRef.current;
      const canvas = lensCanvasRef.current;
      if (!hero || !canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const prefersReduced =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let animId = null;
      let width = 0;
      let height = 0;
      let meshNodes = [];

      function setup() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = hero.getBoundingClientRect();
        width = rect.width || window.innerWidth;
        height = rect.height || 620;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (!targetRef.current.active) {
          const defX = width * 0.72;
          const defY = height * 0.42;
          targetRef.current.x = defX;
          targetRef.current.y = defY;
          currentRef.current.x = defX;
          currentRef.current.y = defY;
        }

        meshNodes = Array.from({ length: 42 }, (_, idx) => ({
          bx: width * (0.45 + ((idx * 29) % 48) / 100),
          by: height * (0.12 + ((idx * 47) % 72) / 100),
          phase: idx * 0.72
        }));
      }

      let t = 0;
      function draw() {
        t += 0.016;
        ctx.clearRect(0, 0, width, height);

        if (!targetRef.current.active && !prefersReduced) {
          targetRef.current.x = width * 0.72 + Math.cos(t * 0.65) * 28;
          targetRef.current.y = height * 0.42 + Math.sin(t * 0.85) * 20;
        }
        currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.14;
        currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.14;

        const lx = currentRef.current.x;
        const ly = currentRef.current.y;
        const radius = width < 640 ? 85 : 122;
        const isDark = theme === "graphite";

        // Subtle illusional parallax shift on background portrait layers
        if (!prefersReduced) {
          const normX = lx / Math.max(1, width) - 0.5;
          const normY = ly / Math.max(1, height) - 0.5;
          const shiftX = (-normX * 14).toFixed(2);
          const shiftY = (-normY * 10).toFixed(2);

          if (bgBaseLayerRef.current) {
            bgBaseLayerRef.current.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0) scale(1.03)`;
          }
          if (bgVividLayerRef.current) {
            // Slightly deeper scale inside the optical lens for subtle magnifying depth illusion
            const lensShiftX = (-normX * 20).toFixed(2);
            const lensShiftY = (-normY * 14).toFixed(2);
            bgVividLayerRef.current.style.transform = `translate3d(${lensShiftX}px, ${lensShiftY}px, 0) scale(1.06)`;
          }
        }

        if (bgVividClipRef.current) {
          const bgStart = width >= 1024 ? width * 0.36 : 0;
          bgVividClipRef.current.style.clipPath = `circle(${radius}px at ${lx - bgStart}px ${ly}px)`;
        }

        const liveNodes = meshNodes.map((n) => ({
          x: n.bx + Math.sin(t + n.phase) * 7,
          y: n.by + Math.cos(t * 0.85 + n.phase) * 7
        }));

        // Clipped circular neural mesh & optical grid
        ctx.save();
        ctx.beginPath();
        ctx.arc(lx, ly, radius, 0, Math.PI * 2);
        ctx.clip();

        ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.22)" : "rgba(37, 99, 235, 0.14)";
        ctx.lineWidth = 0.75;
        const step = 20;
        for (let x = Math.floor((lx - radius) / step) * step; x <= lx + radius; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, ly - radius);
          ctx.lineTo(x, ly + radius);
          ctx.stroke();
        }
        for (let y = Math.floor((ly - radius) / step) * step; y <= ly + radius; y += step) {
          ctx.beginPath();
          ctx.moveTo(lx - radius, y);
          ctx.lineTo(lx + radius, y);
          ctx.stroke();
        }

        // Neural connections inside lens
        for (let i = 0; i < liveNodes.length; i++) {
          const a = liveNodes[i];
          for (let j = i + 1; j < liveNodes.length; j++) {
            const b = liveNodes[j];
            if (Math.hypot(a.x - b.x, a.y - b.y) < 115) {
              ctx.strokeStyle = isDark ? "rgba(96, 165, 250, 0.45)" : "rgba(37, 99, 235, 0.36)";
              ctx.lineWidth = 0.95;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }

        for (let i = 0; i < liveNodes.length; i++) {
          const n = liveNodes[i];
          ctx.fillStyle = isDark ? "rgba(243, 244, 246, 0.8)" : "rgba(17, 24, 39, 0.75)";
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle crosshair
        ctx.strokeStyle = isDark ? "rgba(96, 165, 250, 0.5)" : "rgba(37, 99, 235, 0.42)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(lx - 10, ly);
        ctx.lineTo(lx + 10, ly);
        ctx.moveTo(lx, ly - 10);
        ctx.lineTo(lx, ly + 10);
        ctx.stroke();
        ctx.restore();

        // Outer lens ring + subtle rotating arc
        ctx.strokeStyle = isDark ? "rgba(203, 213, 225, 0.32)" : "rgba(17, 24, 39, 0.2)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(lx, ly, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = isDark ? "rgba(96, 165, 250, 0.65)" : "rgba(37, 99, 235, 0.6)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(lx, ly, radius + 3, t * 0.65, t * 0.65 + Math.PI * 0.3);
        ctx.stroke();

        if (!prefersReduced) {
          animId = window.requestAnimationFrame(draw);
        }
      }

      const updatePointer = (clientX, clientY) => {
        const rect = hero.getBoundingClientRect();
        targetRef.current = {
          x: Math.max(0, Math.min(rect.width, clientX - rect.left)),
          y: Math.max(0, Math.min(rect.height, clientY - rect.top)),
          active: true
        };
      };

      const onMouseMove = (e) => updatePointer(e.clientX, e.clientY);
      const onTouchMove = (e) => {
        if (e.touches && e.touches[0]) {
          updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      };
      const onLeave = () => {
        targetRef.current.active = false;
      };

      setup();
      draw();

      hero.addEventListener("mousemove", onMouseMove, { passive: true });
      hero.addEventListener("touchmove", onTouchMove, { passive: true });
      hero.addEventListener("mouseleave", onLeave, { passive: true });
      window.addEventListener("resize", setup);

      return () => {
        hero.removeEventListener("mousemove", onMouseMove);
        hero.removeEventListener("touchmove", onTouchMove);
        hero.removeEventListener("mouseleave", onLeave);
        window.removeEventListener("resize", setup);
        if (animId) window.cancelAnimationFrame(animId);
      };
    }, [theme]);

    const candidates = profile.photoCandidates || ["assets/profile.jpg"];
    const currentSrc = usingFallback
      ? profile.photoFallback
      : candidates[candidateIndex] || profile.photoFallback;

    const handleImgError = () => {
      if (!usingFallback && candidateIndex + 1 < candidates.length) {
        setCandidateIndex(candidateIndex + 1);
      } else {
        setUsingFallback(true);
      }
    };

    const handleDownloadCV = (e) => {
      if (window.location.protocol === "file:") return;
      e.preventDefault();
      fetch(profile.cvUrl, { method: "HEAD" })
        .then((res) => {
          if (res.ok) {
            const a = document.createElement("a");
            a.href = profile.cvUrl;
            a.download = "Abdul-Rehman-CV.pdf";
            a.click();
          } else {
            onOpenNotice({
              title: "CV File Not Found",
              message: "Place your resume PDF at assets/Abdul-Rehman-CV.pdf."
            });
          }
        })
        .catch(() => {
          onOpenNotice({
            title: "CV File Not Found",
            message: "Place your resume PDF at assets/Abdul-Rehman-CV.pdf."
          });
        });
    };

    const leftFadeGradient =
      theme === "graphite"
        ? "linear-gradient(90deg, #21262E 0%, rgba(33,38,46,0.92) 18%, rgba(33,38,46,0.5) 42%, rgba(33,38,46,0.16) 72%, rgba(33,38,46,0.35) 100%)"
        : "linear-gradient(90deg, #E7EBF1 0%, rgba(231,235,241,0.92) 18%, rgba(231,235,241,0.45) 38%, transparent 62%, rgba(231,235,241,0.22) 100%)";

    const verticalFadeGradient =
      theme === "graphite"
        ? "linear-gradient(to bottom, rgba(33,38,46,0.55) 0%, transparent 14%, transparent 78%, #21262E 100%)"
        : "linear-gradient(to bottom, rgba(231,235,241,0.55) 0%, transparent 14%, transparent 78%, #E7EBF1 100%)";

    return html`
      <section
        id="home"
        ref=${heroRef}
        className="relative overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 sm:py-24 lg:py-28"
      >
        <!-- Full-Bleed Background Portrait with Illusional Parallax & Seamless Studio Merge -->
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-y-0 right-0 w-full lg:w-[64%] opacity-35 sm:opacity-50 lg:opacity-95">
            <div ref=${bgBaseLayerRef} className="h-full w-full will-change-transform">
              <img
                src=${currentSrc}
                alt="Abdul Rehman background portrait"
                onError=${handleImgError}
                loading="eager"
                className="h-full w-full object-cover object-[center_12%] grayscale-[12%] contrast-[1.02]"
              />
            </div>

            <!-- Optical Depth Lens Layer (subtle micro-zoom + crisp reveal inside cursor circle) -->
            <div
              ref=${bgVividClipRef}
              className="hidden sm:block absolute inset-0"
            >
              <div ref=${bgVividLayerRef} className="h-full w-full will-change-transform">
                <img
                  src=${currentSrc}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover object-[center_12%] contrast-[1.08] saturate-[1.08]"
                />
              </div>
            </div>

            <!-- Seamless directional & vertical fades integrating portrait into background -->
            <div className="absolute inset-0" style=${{ background: leftFadeGradient }}></div>
            <div className="absolute inset-0" style=${{ background: verticalFadeGradient }}></div>
          </div>
        </div>

        <!-- Subtle ambient neural network canvas -->
        <${NeuralCanvas} theme=${theme} />

        <!-- Interactive optical neural scanner lens canvas -->
        <canvas
          ref=${lensCanvasRef}
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          aria-hidden="true"
        />

        <!-- Foreground Content -->
        <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 backdrop-blur-sm px-3.5 py-1 mb-7">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"></span>
              <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-secondary)]">
                ${profile.heroLabel}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)]">
              ${profile.heroHeading}
            </h1>

            <div className="mt-7 flex flex-col gap-1 border-l-2 border-[var(--border-hover)] pl-4">
              <p className="font-heading text-lg sm:text-xl font-medium text-[var(--text-primary)]">
                ${profile.name}
              </p>
              <p className="font-mono-tech text-xs sm:text-[13px] text-[var(--text-secondary)]">
                ${profile.title}
              </p>
              <p className="mt-1 font-mono-tech text-xs text-[var(--text-muted)]">
                Focus: <span className="text-[var(--text-primary)]">${FOCUS_PHRASES[phraseIdx].slice(0, charCount)}</span>
                <span className="typing-caret" aria-hidden="true"></span>
              </p>
            </div>

            <p className="mt-6 max-w-xl text-base leading-[1.75] text-[var(--text-secondary)]">
              ${profile.shortIntro}
            </p>

            <!-- Clean Action Buttons -->
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                style=${{ backgroundColor: "var(--cta-bg)", color: "var(--cta-text)" }}
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Explore My Work</span>
                <${Icon} name="arrowRight" size=${15} />
              </a>

              <a
                href=${profile.cvUrl}
                download="Abdul-Rehman-CV.pdf"
                onClick=${handleDownloadCV}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] transition-colors"
              >
                <${Icon} name="download" size=${15} className="text-[var(--text-muted)]" />
                <span>Download CV</span>
              </a>

              <a
                href=${profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abdul Rehman LinkedIn Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] transition-colors"
              >
                <${Icon} name="linkedin" size=${17} />
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.Hero = Hero;
})();

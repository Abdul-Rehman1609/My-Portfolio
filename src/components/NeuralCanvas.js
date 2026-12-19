(function () {
  const { useEffect, useRef } = window.React;
  const { html } = window.UI;

  // Interactive cursor-reactive node mesh for Hero background
  function NeuralCanvas({ theme }) {
    const canvasRef = useRef(null);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const prefersReducedMotion =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let animId = null;
      let width = 0;
      let height = 0;
      let nodes = [];
      const pointer = { x: -9999, y: -9999, active: false };

      function initNodes() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        width = rect.width || window.innerWidth;
        height = rect.height || 640;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.min(38, Math.max(16, Math.floor((width * height) / 32000)));
        nodes = Array.from({ length: count }, (_, idx) => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: idx % 5 === 0 ? 2 : 1.4,
          accent: idx % 6 === 0
        }));
      }

      function drawFrame() {
        ctx.clearRect(0, 0, width, height);
        const isLight = theme === "light";
        const lineRgb = isLight ? "75, 85, 99" : "180, 188, 200";
        const accentRgb = isLight ? "37, 99, 235" : "96, 165, 250";

        const maxDist = 145;
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          if (!prefersReducedMotion) {
            // Subtle magnetic pull toward cursor
            if (pointer.active) {
              const pdx = pointer.x - a.x;
              const pdy = pointer.y - a.y;
              const pdist = Math.sqrt(pdx * pdx + pdy * pdy);
              if (pdist > 10 && pdist < 180) {
                a.x += (pdx / pdist) * 0.18;
                a.y += (pdy / pdist) * 0.18;
              }
            }
            a.x += a.vx;
            a.y += a.vy;
            if (a.x < 0 || a.x > width) a.vx *= -1;
            if (a.y < 0 || a.y > height) a.vy *= -1;
          }

          // Connect node to pointer when close
          if (pointer.active) {
            const pdx = pointer.x - a.x;
            const pdy = pointer.y - a.y;
            const pdist = Math.sqrt(pdx * pdx + pdy * pdy);
            if (pdist < 155) {
              const pAlpha = (1 - pdist / 155) * 0.24;
              ctx.strokeStyle = `rgba(${accentRgb}, ${pAlpha})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.stroke();
            }
          }

          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * 0.14;
              ctx.strokeStyle = `rgba(${lineRgb}, ${alpha})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          ctx.fillStyle = n.accent ? `rgba(${accentRgb}, 0.48)` : `rgba(${lineRgb}, 0.35)`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }

        if (!prefersReducedMotion) {
          animId = window.requestAnimationFrame(drawFrame);
        }
      }

      const parent = canvas.parentElement;
      const onMove = (e) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      };
      const onLeave = () => {
        pointer.active = false;
      };

      if (parent) {
        parent.addEventListener("mousemove", onMove, { passive: true });
        parent.addEventListener("mouseleave", onLeave, { passive: true });
      }

      initNodes();
      drawFrame();

      const handleResize = () => {
        initNodes();
        if (prefersReducedMotion) drawFrame();
      };
      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        if (parent) {
          parent.removeEventListener("mousemove", onMove);
          parent.removeEventListener("mouseleave", onLeave);
        }
        if (animId) window.cancelAnimationFrame(animId);
      };
    }, [theme]);

    return html`
      <canvas
        ref=${canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
        aria-hidden="true"
      />
    `;
  }

  window.PortfolioComponents.NeuralCanvas = NeuralCanvas;
})();

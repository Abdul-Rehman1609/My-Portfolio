(function () {
  const { useState, useEffect } = window.React;
  const { html } = window.UI;
  const data = window.PORTFOLIO_DATA;
  const {
    Navbar,
    Hero,
    About,
    Education,
    Skills,
    Projects,
    Experience,
    Certifications,
    Services,
    CareerInterests,
    Contact,
    Footer,
    ScrollToTop,
    CertificateModal,
    CaseStudyModal,
    NoticeModal,
    EmailModal
  } = window.PortfolioComponents;

  function App() {
    const [activeSection, setActiveSection] = useState("home");
    const [selectedCert, setSelectedCert] = useState(null);
    const [selectedProject, setSelectedProject] = useState(null);
    const [notice, setNotice] = useState(null);
    const [emailModal, setEmailModal] = useState({ open: false, draft: null });
    const [theme, setTheme] = useState(() => {
      try {
        return localStorage.getItem("portfolio-theme") || "graphite";
      } catch (_) {
        return "graphite";
      }
    });

    useEffect(() => {
      if (theme === "light") {
        document.documentElement.setAttribute("data-theme", "light");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("portfolio-theme", theme);
      } catch (_) {}
    }, [theme]);

    useEffect(() => {
      const sectionIds = data.navLinks.map((item) => item.id);
      const elements = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      if (!elements.length || typeof IntersectionObserver === "undefined") return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
      );

      elements.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, []);

    const toggleTheme = () => {
      setTheme((prev) => (prev === "light" ? "graphite" : "light"));
    };

    const openEmailModal = (draft) => {
      setEmailModal({ open: true, draft: draft || null });
    };

    return html`
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[var(--border-hover)] selection:text-[var(--text-primary)]">
        <${Navbar}
          activeSection=${activeSection}
          navLinks=${data.navLinks}
          profile=${data.profile}
          theme=${theme}
          onToggleTheme=${toggleTheme}
          onOpenEmail=${openEmailModal}
        />

        <main>
          <${Hero}
            profile=${data.profile}
            theme=${theme}
            onOpenNotice=${setNotice}
          />
          <${About} about=${data.about} />
          <${Education} education=${data.education} />
          <${Skills} skillCategories=${data.skillCategories} />
          <${Projects}
            projects=${data.projects}
            onOpenCaseStudy=${setSelectedProject}
          />
          <${Experience} experience=${data.experience} />
          <${Certifications}
            certifications=${data.certifications}
            onViewCertificate=${setSelectedCert}
          />
          <${Services} services=${data.services} />
          <${CareerInterests} careerInterests=${data.careerInterests} />
          <${Contact}
            profile=${data.profile}
            onOpenNotice=${setNotice}
            onOpenEmail=${openEmailModal}
          />
        </main>

        <${Footer} profile=${data.profile} onOpenEmail=${openEmailModal} />
        <${ScrollToTop} />

        <${CertificateModal}
          cert=${selectedCert}
          onClose=${() => setSelectedCert(null)}
        />
        <${CaseStudyModal}
          project=${selectedProject}
          onClose=${() => setSelectedProject(null)}
        />
        <${NoticeModal}
          notice=${notice}
          onClose=${() => setNotice(null)}
        />
        <${EmailModal}
          open=${emailModal.open}
          profile=${data.profile}
          draft=${emailModal.draft}
          onClose=${() => setEmailModal({ open: false, draft: null })}
        />
      </div>
    `;
  }

  const rootEl = document.getElementById("root");
  if (rootEl && window.ReactDOM) {
    if (window.ReactDOM.createRoot) {
      window.ReactDOM.createRoot(rootEl).render(html`<${App} />`);
    } else {
      window.ReactDOM.render(html`<${App} />`, rootEl);
    }
  }
})();

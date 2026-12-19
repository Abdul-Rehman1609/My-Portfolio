(function () {
  const { useState } = window.React;
  const { html } = window.UI;
  const { Icon, SectionHeader, Reveal } = window.PortfolioComponents;

  function Contact({ profile, onOpenNotice, onOpenEmail }) {
    const [form, setForm] = useState({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (field) => (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (submitted) setSubmitted(false);
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const subject =
        form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || "Visitor"}`;
      const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
      setSubmitted(true);
      if (onOpenEmail) {
        onOpenEmail({ subject, body });
      }
    };

    const handleCopyEmail = () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(profile.email).then(() => {
          onOpenNotice({
            title: "Email Copied",
            message: `${profile.email} has been copied to your clipboard.`
          });
        });
      }
    };

    return html`
      <section id="contact" className="bg-[var(--bg-band)] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <${Reveal}>
            <${SectionHeader}
              label="09 · Contact"
              title="Let's Build Something Intelligent."
              subtitle="I'm always interested in connecting with people, discussing AI ideas, collaborating on projects, and exploring opportunities to build meaningful technology."
            />
          <//>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <!-- Left: Contact Info -->
            <div className="lg:col-span-5 space-y-5">
              <${Reveal}>
                <div className="minimal-card rounded-2xl p-6 space-y-5">
                  <div>
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      Direct Channels
                    </span>
                    <h3 className="mt-1 font-heading text-xl font-semibold text-[var(--text-primary)]">
                      ${profile.name}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      BS Artificial Intelligence · UET Lahore
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-[var(--border-hairline)] pt-5">
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <${Icon} name="mail" size=${16} className="shrink-0 text-[var(--text-secondary)]" />
                        <div className="min-w-0">
                          <div className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                            Email
                          </div>
                          <a
                            href=${`mailto:${profile.email}`}
                            className="block truncate text-sm font-medium text-[var(--text-primary)] hover:underline"
                          >
                            ${profile.email}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick=${handleCopyEmail}
                        title="Copy email address"
                        aria-label="Copy email address"
                        className="rounded-md border border-[var(--border-hairline)] p-1.5 text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] transition-colors"
                      >
                        <${Icon} name="copy" size=${13} />
                      </button>
                    </div>

                    <a
                      href=${profile.phoneHref}
                      className="flex items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-3 hover:border-[var(--border-hover)] transition-colors"
                    >
                      <${Icon} name="phone" size=${16} className="shrink-0 text-[var(--text-secondary)]" />
                      <div>
                        <div className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                          Phone
                        </div>
                        <div className="text-sm font-medium text-[var(--text-primary)]">
                          ${profile.phone}
                        </div>
                      </div>
                    </a>

                    <a
                      href=${profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-3 hover:border-[var(--border-hover)] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <${Icon} name="linkedin" size=${16} className="shrink-0 text-[var(--text-secondary)]" />
                        <div className="min-w-0">
                          <div className="font-mono-tech text-[10px] uppercase text-[var(--text-muted)]">
                            LinkedIn
                          </div>
                          <div className="truncate text-sm font-medium text-[var(--text-primary)]">
                            linkedin.com/in/abdulrehman-5a5739375
                          </div>
                        </div>
                      </div>
                      <${Icon} name="externalLink" size=${13} className="shrink-0 text-[var(--text-muted)]" />
                    </a>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick=${() => onOpenEmail && onOpenEmail(null)}
                      style=${{ backgroundColor: "var(--cta-bg)", color: "var(--cta-text)" }}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
                    >
                      <${Icon} name="mail" size=${14} />
                      <span>Email Me</span>
                    </button>

                    <a
                      href=${profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-colors"
                    >
                      <${Icon} name="linkedin" size=${14} className="text-[var(--text-secondary)]" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              <//>
            </div>

            <!-- Right: Contact Form -->
            <div className="lg:col-span-7">
              <${Reveal} delay=${70}>
                <form
                  onSubmit=${handleSubmit}
                  className="minimal-card rounded-2xl p-6 sm:p-8 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value=${form.name}
                        onInput=${handleChange("name")}
                        placeholder="Your name"
                        className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--border-hover)] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value=${form.email}
                        onInput=${handleChange("email")}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--border-hover)] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value=${form.subject}
                      onInput=${handleChange("subject")}
                      placeholder="Internship opportunity, AI project collaboration, or inquiry"
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--border-hover)] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows="5"
                      required
                      value=${form.message}
                      onInput=${handleChange("message")}
                      placeholder="Share details about your idea, role, or project..."
                      className="w-full resize-y rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-nested)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--border-hover)] transition-colors"
                    ></textarea>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      style=${{ backgroundColor: "var(--cta-bg)", color: "var(--cta-text)" }}
                      className="inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
                    >
                      <${Icon} name="send" size=${14} />
                      <span>Send Message</span>
                    </button>

                    ${submitted
                      ? html`
                          <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--text-primary)]">
                            <${Icon} name="check" size=${14} className="text-[var(--accent)]" />
                            Message ready — choose Gmail, Mail App, or Copy.
                          </span>
                        `
                      : html`
                          <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                            Supports Gmail Web, Mail App & Clipboard Copy
                          </span>
                        `}
                  </div>
                </form>
              <//>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  window.PortfolioComponents.Contact = Contact;
})();

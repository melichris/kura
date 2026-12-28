export const DEFAULT_TOKEN_CSS = `:root {
  /* Colors */
  --color-bg: #0b0e12;
  --color-bg-green: #0d1a13;
  --color-bg-cream: #f0ece3;
  --color-bg-lime: #c8f135;
  --color-text-primary: #ffffff;
  --color-text-muted: #888888;
  --color-text-dark: #1a1a1a;
  --color-accent: #c8f135;
  --color-card-bg: #161b1f;
  --color-card-border: #2a2f35;
  --color-navbar-bg: #0b0e12;
  --color-navbar-border: #1e2328;

  /* Gradients */
  --gradient-card-green: linear-gradient(135deg, #1a3a2a, #0d2018);
  --gradient-card-orange: linear-gradient(135deg, #8b4a1a, #5a2e0a);
  --gradient-card-blue: linear-gradient(135deg, #1a2a3a, #0d1a28);
  --gradient-card-purple: linear-gradient(135deg, #2a1a3a, #1a0d28);
  --gradient-card-teal: linear-gradient(135deg, #1a2a2a, #0d1a1a);
  --gradient-card-gold: linear-gradient(135deg, #3a2a0a, #28180a);

  /* Typography */
  --font-heading: 'Syne', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-size-hero: clamp(3rem, 8vw, 7rem);
  --font-size-section-heading: clamp(2rem, 4vw, 3.5rem);
  --font-size-contact-heading: clamp(2.5rem, 6vw, 6rem);
  --font-size-body: 0.95rem;
  --font-size-label: 0.75rem;
  --font-size-card-title: 1.5rem;
  --font-weight-heading: 800;
  --font-weight-body: 400;
  --letter-spacing-label: 0.15em;

  /* Spacing */
  --spacing-section-padding-y: 120px;
  --spacing-section-padding-x: 40px;
  --spacing-content-max-width: 1200px;
  --spacing-card-padding: 24px;
  --spacing-card-radius: 16px;
  --spacing-navbar-height: 64px;
  --spacing-avatar-radius: 24px;

  /* Borders */
  --border-card-border-width: 1px;
  --border-card-border-style: solid;
  --border-navbar-border-width: 1px;
  --border-button-border-radius: 9999px;
  --border-tag-border-color: #3a3a3a;

  /* Shadows */
  --shadow-card-hover: 0 8px 32px rgba(0, 0, 0, 0.3);
}


@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) {
    --color-bg: #f0ece3;
    --color-text-primary: #1a1a1a;
    --color-text-muted: #666666;
    --color-card-bg: #ffffff;
    --color-card-border: #e0ddd4;
    --color-navbar-bg: #f0ece3;
    --color-navbar-border: #e0ddd4;
    --color-accent: #8ba82a;
  }
}

[data-theme="light"] {
  --color-bg: #f0ece3;
  --color-text-primary: #1a1a1a;
  --color-text-muted: #666666;
  --color-card-bg: #ffffff;
  --color-card-border: #e0ddd4;
  --color-navbar-bg: #f0ece3;
  --color-navbar-border: #e0ddd4;
  --color-accent: #8ba82a;
}

[data-theme="dark"] {
  --color-bg: #0b0e12;
  --color-text-primary: #ffffff;
  --color-text-muted: #888888;
  --color-card-bg: #161b1f;
  --color-card-border: #2a2f35;
  --color-navbar-bg: #0b0e12;
  --color-navbar-border: #1e2328;
  --color-accent: #c8f135;
}`;

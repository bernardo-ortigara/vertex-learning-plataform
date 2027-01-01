/** Maps Clerk's components to Vertex tokens. The tokens follow the theme, so dark mode does too. */
export const clerkAppearance = {
  variables: {
    colorPrimary: "var(--accent-default)",
    colorPrimaryForeground: "var(--text-on-accent)",
    colorBackground: "var(--bg-surface)",
    colorForeground: "var(--text-primary)",
    colorMuted: "var(--bg-canvas)",
    colorMutedForeground: "var(--text-secondary)",
    colorNeutral: "var(--text-primary)",
    colorInput: "var(--bg-surface)",
    colorInputForeground: "var(--text-primary)",
    colorRing: "var(--border-focus)",
    colorDanger: "var(--status-danger)",
    colorSuccess: "var(--status-success)",
    colorWarning: "var(--status-warning)",
    borderRadius: "var(--radius-sm)",
    fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
  },
  elements: {
    // Matches the medium Avatar.
    userButtonAvatarBox: { width: "2.25rem", height: "2.25rem" },
  },
};

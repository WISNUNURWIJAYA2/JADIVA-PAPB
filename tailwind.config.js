/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        primary: "#1E40AF",
        "on-primary": "#FFFFFF",
        "primary-container": "#EFEFFF",
        "on-primary-container": "#173BAB",
        secondary: "#0284C7",
        "on-secondary": "#001524",
        "secondary-container": "#E7F2FF",
        "on-secondary-container": "#004B73",
        surface: "#F8FAFC",
        "on-surface": "#0F172A",
        "surface-container": "#FFFFFF",
        "on-surface-container": "#0F172A",
        "surface-container-low": "#F1F5F9",
        "on-surface-variant": "#475569",
        outline: "#94A3B8",
        "outline-variant": "#E2E8F0",
        "emerald-online": "#10B981",
        "status-online-container": "#D1FAE5",
        "on-status-online-container": "#005236",
        "amber-deadline": "#F59E0B",
        "status-deadline-container": "#FEF3C7",
        "on-status-deadline-container": "#653E00",
        error: "#BA1A1A",
        "on-error": "#FFFFFF",
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#2563eb",
          600: "#1d4ed8",
          700: "#1e40af",
          900: "#1e3a8a"
        }
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "12px",
        md: "12px",
        lg: "16px",
        full: "9999px"
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif"
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace"
        ]
      }
    }
  },
  plugins: []
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        primary: "#6B0F1A",
        "on-primary": "#FFFFFF",
        "primary-container": "#FDE8EB",
        "on-primary-container": "#6B0F1A",
        secondary: "#9B1C31",
        "on-secondary": "#FFFFFF",
        "secondary-container": "#FCE7EC",
        "on-secondary-container": "#6B0F1A",
        accent: "#D16579",
        surface: "#FEC89A",
        "on-surface": "#2B0A0F",
        "surface-container": "#FFFFFF",
        "on-surface-container": "#2B0A0F",
        "surface-container-low": "#FFF3E6",
        "on-surface-variant": "#6B4F56",
        outline: "#9E747B",
        "outline-variant": "#F2C2A8",
        "emerald-online": "#10B981",
        "status-online-container": "#D1FAE5",
        "on-status-online-container": "#005236",
        "amber-deadline": "#F59E0B",
        "status-deadline-container": "#FEF3C7",
        "on-status-deadline-container": "#653E00",
        error: "#BA1A1A",
        "on-error": "#FFFFFF",
        brand: {
          50: "#fde8eb",
          100: "#fad1d8",
          500: "#9B1C31",
          600: "#6B0F1A",
          700: "#540B14",
          900: "#2B0A0F"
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

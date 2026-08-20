module.exports = {
  darkMode: "class",
  content: ["./*.html", "./assets/js/**/*.js"],
  theme: {
    extend: {
      colors: {
        "taupe": "#8C8276", "primary-fixed": "#e5e2e1", "sage": "#B2B8A3",
        "surface-container-low": "#f4f3f1", "on-secondary": "#ffffff",
        "tertiary-fixed": "#e6e2df", "on-primary": "#ffffff",
        "on-tertiary-fixed-variant": "#484645", "on-secondary-container": "#716252",
        "primary-container": "#1c1b1b", "surface-container-lowest": "#ffffff",
        "primary-fixed-dim": "#c8c6c5", "on-secondary-fixed-variant": "#524436",
        "outline": "#747878", "tertiary-fixed-dim": "#cac6c4", "error": "#ba1a1a",
        "surface": "#faf9f7", "tertiary": "#000000", "outline-variant": "#c4c7c7",
        "on-tertiary": "#ffffff", "secondary-fixed": "#f4dfcb",
        "on-primary-fixed": "#1c1b1b", "inverse-primary": "#c8c6c5",
        "on-primary-container": "#858383", "secondary-fixed-dim": "#d7c3b0",
        "on-tertiary-container": "#868382", "surface-bright": "#faf9f7",
        "background": "#faf9f7", "on-background": "#1a1c1b", "fossil": "#6D6D6D",
        "inverse-surface": "#2f3130", "on-tertiary-fixed": "#1c1b1a",
        "surface-variant": "#e3e2e0", "on-error": "#ffffff",
        "on-primary-fixed-variant": "#474746", "tertiary-container": "#1c1b1a",
        "on-surface": "#1a1c1b", "secondary-container": "#f4dfcb",
        "inverse-on-surface": "#f1f1ef", "error-container": "#ffdad6",
        "surface-container-highest": "#e3e2e0", "surface-dim": "#dadad8",
        "primary": "#000000", "surface-tint": "#5f5e5e", "sand": "#E5DED1",
        "on-secondary-fixed": "#241a0e", "on-surface-variant": "#444748",
        "surface-container-high": "#e9e8e6", "surface-container": "#efeeec",
        "secondary": "#6b5c4c", "on-error-container": "#93000a"
      },
      borderRadius: { "DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px" },
      spacing: {
        "margin-mobile": "20px", "section-gap": "120px", "margin-desktop": "64px",
        "gutter-mobile": "16px", "container-max": "1440px", "gutter-desktop": "32px"
      },
      fontFamily: {
        "body-lg": ["Hanken Grotesk"], "display-lg": ["Playfair Display"],
        "headline-md": ["Playfair Display"], "headline-lg": ["Playfair Display"],
        "headline-lg-mobile": ["Playfair Display"], "body-md": ["Hanken Grotesk"],
        "label-sm": ["Hanken Grotesk"], "label-lg": ["Hanken Grotesk"]
      },
      fontSize: {
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "display-lg": ["64px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "400" }],
        "headline-md": ["28px", { "lineHeight": "1.3", "fontWeight": "400" }],
        "headline-lg": ["40px", { "lineHeight": "1.2", "fontWeight": "400" }],
        "headline-lg-mobile": ["32px", { "lineHeight": "1.2", "fontWeight": "400" }],
        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "label-sm": ["12px", { "lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "500" }],
        "label-lg": ["14px", { "lineHeight": "1.2", "letterSpacing": "0.1em", "fontWeight": "600" }]
      }
    }
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/container-queries")]
};

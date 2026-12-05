export const constants = {
  theme: {
    autoContrast: true,
    black: "#30241a",

    colors: {
      dark: [
        "#fff4dc",
        "#ded3bd",
        "#bcb29e",
        "#9b907e",
        "#796f5f",
        "#584e40",
        "#44382c",
        "#3a2e23",
        "#30241a",
        "#2b2017",
      ],

      // Mantine uses gray for neutrals and expects its lightest shade to be darker than the background
      gray: [
        "#ded3bd",
        "#bcb29e",
        "#9b907e",
        "#796f5f",
        "#584e40",
        "#44382c",
        "#3a2e23",
        "#30241a",
        "#2b2017",
        "#2b2017",
      ],

      "ra-blue": [
        "#eaf5ff",
        "#d6e4f4",
        "#c2d3e9",
        "#aec3de",
        "#99b2d2",
        "#85a1c7",
        "#7190bc",
        "#5a7ba8",
        "#436793",
        "#2c527f",
      ],

      "ra-green": [
        "#e6fcf4",
        "#d1f1e5",
        "#bde6d7",
        "#a8dbc8",
        "#93d0b9",
        "#7fc5ab",
        "#6aba9c",
        "#53a487",
        "#3c8e71",
        "#25785c",
      ],

      "ra-orange": [
        "#fff0e5",
        "#f8e1d0",
        "#f1d2ba",
        "#eac2a4",
        "#e2b38f",
        "#dba47a",
        "#d49564",
        "#bd804f",
        "#a76b39",
        "#905624",
      ],

      "ra-pink": [
        "#ffeef5",
        "#f8dde8",
        "#f0ccdb",
        "#e8bace",
        "#e1a9c2",
        "#da98b5",
        "#d287a8",
        "#bb7293",
        "#a55e7e",
        "#8e4969",
      ],

      "ra-purple": [
        "#f7f0ff",
        "#e8ddf4",
        "#d8c9e9",
        "#c8b6de",
        "#b9a3d3",
        "#aa8fc8",
        "#9a7cbd",
        "#8668a7",
        "#715491",
        "#5d407b",
      ],

      "ra-red": [
        "#ffeae9",
        "#fbd2d1",
        "#f7bab8",
        "#f4a2a0",
        "#f08a88",
        "#ec726f",
        "#e85a57",
        "#cf3e3f",
        "#b72127",
        "#9e050f",
      ],
    },

    cursorType: "pointer",

    defaultGradient: {
      from: "ra-green.6",
      to: "ra-green.8",
    },

    defaultRadius: 0,
    fontFamily: '"Roboto", sans-serif',
    fontFamilyMonospace: '"Roboto Mono", monospace',
    luminanceThreshold: 0.33,

    other: {
      errorColor: "ra-red",
    },

    primaryColor: "ra-green",
    primaryShade: 6,
    respectReducedMotion: true,

    shadows: {
      lg: "0.75rem -0.75rem var(--mantine-color-shadow)",
      md: "0.5rem -0.5rem var(--mantine-color-shadow)",
      sm: "0.25rem -0.25rem var(--mantine-color-shadow)",
      xl: "0.875rem -0.875rem var(--mantine-color-shadow)",
      xs: "0.125rem -0.125rem var(--mantine-color-shadow)",
    },

    white: "#fff4dc",
  },
} as const;

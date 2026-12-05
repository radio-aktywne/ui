import type { CSSVariablesResolver, MantineTheme } from "@mantine/core";

/** Resolves the CSS variables of the theme, to be passed to `MantineProvider` with the light color scheme */
export function resolveCssVariables(theme: MantineTheme) {
  return {
    dark: {},
    light: {
      "--mantine-color-default": "var(--mantine-color-dark-1)",
      "--mantine-color-default-border": "var(--mantine-color-dark-2)",
      "--mantine-color-default-hover": "var(--mantine-color-dark-2)",
      "--mantine-color-dimmed": "var(--mantine-color-dark-5)",
      "--mantine-color-disabled": "var(--mantine-color-dark-1)",
      "--mantine-color-disabled-border": "var(--mantine-color-dark-2)",
      "--mantine-color-disabled-color": "var(--mantine-color-dark-3)",
      "--mantine-color-error": `var(--mantine-color-${theme.other.errorColor}-filled)`,
      "--mantine-color-placeholder": "var(--mantine-color-dark-4)",
      "--mantine-color-success": "var(--mantine-primary-color-filled)",
    },
    variables: {
      "--mantine-color-shadow": "var(--mantine-primary-color-filled)",
    },
  } satisfies ReturnType<CSSVariablesResolver>;
}

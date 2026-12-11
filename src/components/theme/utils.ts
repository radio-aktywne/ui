import type { MantineTheme } from "@mantine/core";

import { defaultCssVariablesResolver } from "@mantine/core";
import { pickBy } from "es-toolkit/object";

import type { Variables } from "./types";

import { resolveCssVariables } from "../../lib/resolve-css-variables";

function resolveVariables(theme: MantineTheme) {
  return Object.fromEntries(
    [defaultCssVariablesResolver(theme), resolveCssVariables(theme)].flatMap(
      ({ light, variables }) => Object.entries({ ...variables, ...light }),
    ),
  );
}

function expandValue(value: string, variables: Variables) {
  return value.replaceAll(
    /var\((--[\w-]+)\)/g,
    (reference: string, name: string) =>
      variables[name] === undefined
        ? reference
        : expandValue(variables[name], variables),
  );
}

export function getVariables(parent: MantineTheme, theme: MantineTheme) {
  const before = resolveVariables(parent);
  const after = resolveVariables(theme);

  return pickBy(
    after,
    (value, key) =>
      expandValue(value, after) !== expandValue(before[key] ?? "", before),
  );
}

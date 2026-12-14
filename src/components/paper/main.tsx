"use client";

import {
  createPolymorphicComponent,
  Paper as MantinePaper,
  useMantineTheme,
} from "@mantine/core";
import clsx from "clsx";

import type { BasePaperInput, PaperInput } from "./types";

import { Theme } from "../theme";
import classes from "./styles.module.css";

/** Surface with a border and an offset shadow */
export const Paper = createPolymorphicComponent<"div", BasePaperInput>(
  function Paper({
    className,
    color,
    component,
    shadowSize = "md",
    ...input
  }: PaperInput) {
    const theme = useMantineTheme();

    return (
      <Theme
        className={clsx(classes.root, className)}
        renderRoot={(props) => (
          <MantinePaper component={component} shadow={shadowSize} {...props} />
        )}
        theme={{ primaryColor: color ?? theme.primaryColor }}
        {...input}
      />
    );
  },
);

"use client";

import { Box as MantineBox, Stack as MantineStack } from "@mantine/core";
import clsx from "clsx";

import type { PosterInput } from "./types";

import classes from "./styles.module.css";

/** Dark band opening a page */
export function Poster({
  children,
  className,
  cover,
  mod,
  size = "lg",
  ...input
}: PosterInput) {
  return (
    <MantineBox
      className={clsx(classes.root, className)}
      mod={[{ size: size }, mod]}
      {...input}
    >
      <MantineStack className={classes.content} gap="md">
        {children}
      </MantineStack>
      {cover && <MantineBox className={classes.cover}>{cover}</MantineBox>}
    </MantineBox>
  );
}

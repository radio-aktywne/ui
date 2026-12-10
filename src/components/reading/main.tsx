"use client";

import {
  Box as MantineBox,
  Stack as MantineStack,
  Text as MantineText,
} from "@mantine/core";
import clsx from "clsx";

import type { ReadingInput } from "./types";

import classes from "./styles.module.css";

/** Text with details and an aside */
export function Reading({
  aside,
  children,
  className,
  details = [],
  ...input
}: ReadingInput) {
  return (
    <MantineBox className={clsx(classes.root, className)} {...input}>
      <MantineStack className={classes.details} gap="lg">
        {details.map(({ label, value }, index) => (
          <MantineStack className={classes.detail} gap={0} key={index}>
            <MantineText variant="meta">{label}</MantineText>
            <MantineText fw="bold" size="lg">
              {value}
            </MantineText>
          </MantineStack>
        ))}
      </MantineStack>
      <MantineStack className={classes.content} gap="xl">
        {children}
      </MantineStack>
      <MantineBox className={classes.aside}>{aside}</MantineBox>
    </MantineBox>
  );
}

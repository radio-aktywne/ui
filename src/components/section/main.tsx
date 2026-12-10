"use client";

import { Box as MantineBox } from "@mantine/core";
import clsx from "clsx";

import type { SectionInput } from "./types";

import classes from "./styles.module.css";

/** Band of content on a page */
export function Section({ className, ...input }: SectionInput) {
  return (
    <MantineBox
      className={clsx(classes.root, className)}
      component="section"
      {...input}
    />
  );
}

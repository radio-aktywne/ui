"use client";

import { createPolymorphicComponent, Box as MantineBox } from "@mantine/core";
import clsx from "clsx";

import type { BasePageInput, PageInput } from "./types";

import classes from "./styles.module.css";

/** Page with a grid of panels */
export const Page = createPolymorphicComponent<"div", BasePageInput>(
  function Page({ children, className, columns, ...input }: PageInput) {
    return (
      <MantineBox
        className={clsx(classes.root, className)}
        style={{ gridTemplateColumns: columns }}
        {...input}
      >
        {children}
      </MantineBox>
    );
  },
);

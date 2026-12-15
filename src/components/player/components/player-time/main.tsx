"use client";

import { createPolymorphicComponent, Text as MantineText } from "@mantine/core";
import clsx from "clsx";

import type { BasePlayerTimeInput, PlayerTimeInput } from "./types";

import classes from "./styles.module.css";

/** Time of what is playing */
export const PlayerTime = createPolymorphicComponent<"p", BasePlayerTimeInput>(
  function PlayerTime({ className, ...input }: PlayerTimeInput) {
    return (
      <MantineText
        className={clsx(classes.root, className)}
        variant="meta"
        {...input}
      />
    );
  },
);

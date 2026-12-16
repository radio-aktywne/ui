"use client";

import {
  createPolymorphicComponent,
  UnstyledButton as MantineUnstyledButton,
} from "@mantine/core";
import clsx from "clsx";

import type { BasePlayerActionInput, PlayerActionInput } from "./types";

import classes from "./styles.module.css";

/** Action next to the player controls */
export const PlayerAction = createPolymorphicComponent<
  "button",
  BasePlayerActionInput
>(function PlayerAction({ className, ...input }: PlayerActionInput) {
  return (
    <MantineUnstyledButton
      className={clsx(classes.root, className)}
      {...input}
    />
  );
});

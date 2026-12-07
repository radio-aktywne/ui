"use client";

import {
  createPolymorphicComponent,
  Text as MantineText,
  UnstyledButton as MantineUnstyledButton,
} from "@mantine/core";
import clsx from "clsx";

import type { BaseBrandInput, BrandInput } from "./types";

import { Logo } from "../logo";
import classes from "./styles.module.css";

/** Logo and name, as a link */
export const Brand = createPolymorphicComponent<"a", BaseBrandInput>(
  function Brand({ className, ...input }: BrandInput) {
    return (
      <MantineUnstyledButton
        className={clsx(classes.root, className)}
        component="a"
        {...input}
      >
        <Logo alt="" className={classes.logo} />
        <MantineText className={classes.name}>Radio Aktywne</MantineText>
      </MantineUnstyledButton>
    );
  },
);

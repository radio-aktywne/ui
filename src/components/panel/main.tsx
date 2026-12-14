"use client";

import {
  createPolymorphicComponent,
  Box as MantineBox,
  ColorSwatch as MantineColorSwatch,
  Group as MantineGroup,
  Title as MantineTitle,
} from "@mantine/core";
import clsx from "clsx";

import type { BasePanelInput, PanelInput } from "./types";

import { Paper } from "../paper";
import classes from "./styles.module.css";

/** Panel with a header and content */
export const Panel = createPolymorphicComponent<"div", BasePanelInput>(
  function Panel({
    actions,
    children,
    className,
    color,
    footer,
    title,
    tools,
    ...input
  }: PanelInput) {
    return (
      <Paper className={clsx(classes.root, className)} color={color} {...input}>
        <MantineBox className={classes.content}>
          <MantineGroup className={classes.header} wrap="nowrap">
            <MantineGroup gap="sm" wrap="nowrap">
              <MantineColorSwatch color="var(--mantine-primary-color-filled)" />
              <MantineTitle lineClamp={1} order={6}>
                {title}
              </MantineTitle>
            </MantineGroup>
            {actions && (
              <MantineGroup gap="sm" wrap="nowrap">
                {actions}
              </MantineGroup>
            )}
          </MantineGroup>
          {tools && (
            <MantineGroup className={classes.tools} gap="sm" wrap="nowrap">
              {tools}
            </MantineGroup>
          )}
          <MantineBox className={classes.body}>{children}</MantineBox>
          {footer && (
            <MantineBox className={classes.footer}>{footer}</MantineBox>
          )}
        </MantineBox>
      </Paper>
    );
  },
);

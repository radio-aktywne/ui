"use client";

import {
  createPolymorphicComponent,
  getThemeColor,
  Box as MantineBox,
  ColorSwatch as MantineColorSwatch,
  Group as MantineGroup,
  Title as MantineTitle,
  useMantineTheme,
} from "@mantine/core";
import clsx from "clsx";

import type { BasePanelInput, PanelInput } from "./types";

import { Paper } from "../paper";
import { constants } from "./constants";
import classes from "./styles.module.css";

/** Panel with a header and content */
export const Panel = createPolymorphicComponent<"div", BasePanelInput>(
  function Panel({
    actions,
    children,
    className,
    color,
    footer,
    style,
    title,
    tools,
    ...input
  }: PanelInput) {
    const theme = useMantineTheme();

    const variables =
      color && color in theme.colors
        ? Object.fromEntries(
            constants.color.variables.map((variable) => [
              `--mantine-primary-color-${variable}`,
              `var(--mantine-color-${color}-${variable})`,
            ]),
          )
        : undefined;

    return (
      <Paper
        className={clsx(classes.root, className)}
        shadowColor={color}
        style={[variables, style]}
        {...input}
      >
        <MantineGroup className={classes.header} wrap="nowrap">
          <MantineGroup gap="sm" wrap="nowrap">
            <MantineColorSwatch color={getThemeColor(color, theme)} />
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
        {footer && <MantineBox className={classes.footer}>{footer}</MantineBox>}
      </Paper>
    );
  },
);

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
import { Theme } from "../theme";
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
    const theme = useMantineTheme();

    return (
      <Paper
        className={clsx(classes.root, className)}
        shadowColor={color}
        {...input}
      >
        <Theme
          className={classes.content}
          theme={{ primaryColor: color ?? theme.primaryColor }}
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
          {footer && (
            <MantineBox className={classes.footer}>{footer}</MantineBox>
          )}
        </Theme>
      </Paper>
    );
  },
);

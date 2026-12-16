"use client";

import {
  createPolymorphicComponent,
  extractStyleProps,
  Box as MantineBox,
  Stack as MantineStack,
  Text as MantineText,
  useMantineTheme,
} from "@mantine/core";
import clsx from "clsx";

import type { BaseCardInput, CardInput } from "./types";

import { Theme } from "../theme";
import classes from "./styles.module.css";

/** Card with a cover and a title */
export const Card = createPolymorphicComponent<"div", BaseCardInput>(
  function Card({
    action,
    children,
    className,
    color,
    cover,
    kicker,
    orientation = "vertical",
    size = "xl",
    style,
    title,
    ...input
  }: CardInput) {
    const theme = useMantineTheme();
    const { rest, styleProps } = extractStyleProps(input);

    return (
      <Theme
        className={clsx(classes.root, className)}
        mod={{ orientation: orientation }}
        style={style}
        theme={{ primaryColor: color ?? theme.primaryColor }}
        {...styleProps}
      >
        {cover && <MantineBox className={classes.cover}>{cover}</MantineBox>}
        <MantineBox className={classes.body}>
          <MantineStack className={classes.content} gap="xs">
            {kicker}
            <MantineText
              className={classes.title}
              fw="bold"
              lineClamp={{ horizontal: 1, vertical: 2 }[orientation]}
              size={size}
              {...rest}
            >
              {title}
            </MantineText>
            {children}
          </MantineStack>
          {action}
        </MantineBox>
      </Theme>
    );
  },
);

"use client";

import {
  createPolymorphicComponent,
  extractStyleProps,
  getThemeColor,
  Box as MantineBox,
  Stack as MantineStack,
  Text as MantineText,
  useMantineTheme,
} from "@mantine/core";
import clsx from "clsx";

import type { BaseCardInput, CardInput } from "./types";

import classes from "./styles.module.css";

/** Card with a cover and a title */
export const Card = createPolymorphicComponent<"div", BaseCardInput>(
  function Card({
    children,
    className,
    color,
    cover,
    kicker,
    size = "xl",
    style,
    title,
    ...input
  }: CardInput) {
    const theme = useMantineTheme();
    const { rest, styleProps } = extractStyleProps(input);

    return (
      <MantineBox
        className={clsx(classes.root, className)}
        style={[
          { "--mantine-color-shadow": color && getThemeColor(color, theme) },
          style,
        ]}
        {...styleProps}
      >
        {cover}
        <MantineStack gap="xs">
          {kicker}
          <MantineText
            className={classes.title}
            fw="bold"
            lineClamp={2}
            size={size}
            {...rest}
          >
            {title}
          </MantineText>
          {children}
        </MantineStack>
      </MantineBox>
    );
  },
);

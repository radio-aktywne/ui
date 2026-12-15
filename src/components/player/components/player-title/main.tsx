"use client";

import type { MouseEvent } from "react";

import {
  createPolymorphicComponent,
  Text as MantineText,
  Tooltip as MantineTooltip,
} from "@mantine/core";
import clsx from "clsx";
import { useCallback, useState } from "react";

import type { BasePlayerTitleInput, PlayerTitleInput } from "./types";

import classes from "./styles.module.css";

/** Title of what is playing */
export const PlayerTitle = createPolymorphicComponent<
  "p",
  BasePlayerTitleInput
>(function PlayerTitle({ children, className, ...input }: PlayerTitleInput) {
  const [opened, setOpened] = useState(false);

  const handleEnter = useCallback((event: MouseEvent<HTMLElement>) => {
    const { clientWidth, scrollWidth } = event.currentTarget;
    setOpened(scrollWidth > clientWidth);
  }, []);

  const handleLeave = useCallback(() => {
    setOpened(false);
  }, []);

  return (
    <MantineTooltip label={children} opened={opened}>
      <MantineText
        className={clsx(classes.root, className)}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        truncate="end"
        {...input}
      >
        {children}
      </MantineText>
    </MantineTooltip>
  );
});

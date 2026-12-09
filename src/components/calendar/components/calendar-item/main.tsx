"use client";

import {
  createPolymorphicComponent,
  getContrastColor,
  getThemeColor,
  Box as MantineBox,
  useMantineTheme,
} from "@mantine/core";
import clsx from "clsx";

import type { BaseCalendarItemInput, CalendarItemInput } from "./types";

import { dayjs } from "../../../../vars/dayjs";
import classes from "./styles.module.css";
import { splitIntoDailyParts } from "./utils";

/** Item in the calendar */
export const CalendarItem = createPolymorphicComponent<
  "div",
  BaseCalendarItemInput
>(function CalendarItem({
  active,
  className,
  color,
  current,
  end,
  mod,
  start,
  style,
  variant = "filled",
  ...input
}: CalendarItemInput) {
  const theme = useMantineTheme();

  const colors = {
    filled: theme.variantColorResolver({
      color: color ?? theme.primaryColor,
      theme: theme,
      variant: "filled",
    }),
    item: getThemeColor(color, theme),
    light: theme.variantColorResolver({
      color: color ?? theme.primaryColor,
      theme: theme,
      variant: "light",
    }),
    text: getContrastColor({
      autoContrast: true,
      color: color ?? theme.primaryColor,
      theme: theme,
    }),
  };

  const localCurrent = dayjs(current).local();
  const localEnd = dayjs(end).local();
  const localStart = dayjs(start).local();

  const weekStart = localCurrent.startOf("week");
  const weekEnd = weekStart.add(1, "week");

  const parts = splitIntoDailyParts(localStart, localEnd);
  const partsInWeek = parts.filter(
    (part) =>
      part.start.isBetween(weekStart, weekEnd, null, "[]") &&
      part.end.isBetween(weekStart, weekEnd, null, "[]"),
  );

  return partsInWeek.map((part, i) => (
    <MantineBox
      className={clsx(classes.item, className)}
      key={i}
      mod={[{ active: active }, mod]}
      style={{
        ...style,
        "--day": part.start.weekday() + 1,
        "--end-hour":
          part.end.isSame(part.end.startOf("day")) &&
          !part.end.isSame(part.start.startOf("day"))
            ? 24
            : part.end.hour(),
        "--end-minute": part.end.minute(),
        "--item-color": colors.item,
        "--item-hover": colors.filled.hover,
        "--item-light": colors.light.background,
        "--item-text": colors.text,
        "--start-hour": part.start.hour(),
        "--start-minute": part.start.minute(),
      }}
      variant={variant}
      {...input}
    />
  ));
});

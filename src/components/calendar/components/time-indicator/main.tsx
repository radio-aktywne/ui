"use client";

import {
  createPolymorphicComponent,
  getThemeColor,
  Box as MantineBox,
  useMantineTheme,
} from "@mantine/core";
import clsx from "clsx";

import type { BaseTimeIndicatorInput, TimeIndicatorInput } from "./types";

import { dayjs } from "../../../../vars/dayjs";
import classes from "./styles.module.css";

/** Indicator of the current time in the calendar */
export const TimeIndicator = createPolymorphicComponent<
  "div",
  BaseTimeIndicatorInput
>(function TimeIndicator({
  className,
  color = "ra-red",
  current,
  style,
  time,
  ...input
}: TimeIndicatorInput) {
  const theme = useMantineTheme();

  const localCurrent = dayjs(current).local();
  const localTime = dayjs(time).local();

  const weekStart = localCurrent.startOf("week");
  const weekEnd = weekStart.add(1, "week");

  if (!localTime.isBetween(weekStart, weekEnd, null, "[)")) return null;

  return (
    <MantineBox
      className={clsx(classes.indicator, className)}
      style={{
        ...style,
        "--day": localTime.weekday() + 1,
        "--hour": localTime.hour(),
        "--indicator-color": getThemeColor(color, theme),
        "--minute": localTime.minute(),
      }}
      {...input}
    />
  );
});

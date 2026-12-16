"use client";

import { Slider as MantineSlider } from "@mantine/core";
import { useUncontrolled } from "@mantine/hooks";
import clsx from "clsx";
import { clamp } from "es-toolkit/math";

import type { PlayerProgressInput } from "./types";

import classes from "./styles.module.css";

/** Edge of the player showing the progress */
export function PlayerProgress({
  className,
  defaultValue,
  max = 100,
  min = 0,
  onChange,
  style,
  value,
  ...input
}: PlayerProgressInput) {
  const [current, setCurrent] = useUncontrolled({
    defaultValue,
    finalValue: min,
    onChange,
    value,
  });

  const position = max > min ? clamp((current - min) / (max - min), 0, 1) : 0;

  const variables = {
    "--player-progress-position": position,
  };

  return (
    <MantineSlider
      className={clsx(classes.root, className)}
      classNames={{
        bar: classes.bar,
        label: classes.label,
        thumb: classes.thumb,
        track: classes.track,
      }}
      max={max}
      min={min}
      onChange={setCurrent}
      size="sm"
      style={[variables, style]}
      value={current}
      {...input}
    />
  );
}

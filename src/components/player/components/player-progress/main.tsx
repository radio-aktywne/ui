"use client";

import { Slider as MantineSlider } from "@mantine/core";
import { useUncontrolled } from "@mantine/hooks";
import clsx from "clsx";
import { clamp } from "es-toolkit/math";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

import type { PlayerProgressInput } from "./types";

import classes from "./styles.module.css";

/** Edge of the player showing the progress */
export function PlayerProgress({
  className,
  defaultValue,
  max = 100,
  min = 0,
  onChange,
  onChangeEnd,
  rate = 0,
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

  const [scrubbing, setScrubbing] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const position = max > min ? clamp((current - min) / (max - min), 0, 1) : 0;

  const handleChange = useCallback(
    (value: number) => {
      setScrubbing(true);
      setCurrent(value);
    },
    [setCurrent],
  );

  const handleChangeEnd = useCallback(
    (value: number) => {
      setScrubbing(false);
      onChangeEnd?.(value);
    },
    [onChangeEnd],
  );

  useLayoutEffect(() => {
    if (
      max <= min ||
      position >= 1 ||
      rate <= 0 ||
      scrubbing ||
      root.current === null
    )
      return;

    const animation = root.current.animate(
      [{ "--player-progress-position": 1 }],
      {
        duration: (((1 - position) * (max - min)) / rate) * 1000,
        easing: "linear",
        fill: "forwards",
      },
    );

    animation.startTime = document.timeline.currentTime;

    return () => animation.cancel();
  }, [max, min, position, rate, scrubbing]);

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
      onChange={handleChange}
      onChangeEnd={handleChangeEnd}
      ref={root}
      size="sm"
      style={[variables, style]}
      value={current}
      {...input}
    />
  );
}

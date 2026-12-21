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
  timestamp,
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
    if (max <= min || rate <= 0 || scrubbing || root.current === null) return;

    const elapsed =
      timestamp === undefined ? 0 : Math.max(0, Date.now() - timestamp) / 1000;
    const start = clamp((current - min + elapsed * rate) / (max - min), 0, 1);

    const animation = root.current.animate(
      [
        { "--player-progress-position": start },
        { "--player-progress-position": 1 },
      ],
      {
        duration: (((1 - start) * (max - min)) / rate) * 1000,
        easing: "linear",
        fill: "both",
      },
    );

    animation.startTime = performance.now();

    return () => animation.cancel();
  }, [current, max, min, rate, scrubbing, timestamp]);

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

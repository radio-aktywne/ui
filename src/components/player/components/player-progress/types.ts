import type { SliderProps as MantineSliderProps } from "@mantine/core";

export type PlayerProgressInput = MantineSliderProps & {
  /** Rate at which the value advances per second */
  rate?: number;

  /** Moment the value refers to, in milliseconds since the epoch */
  timestamp?: number;
};

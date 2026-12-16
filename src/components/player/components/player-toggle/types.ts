import type {
  ActionIconProps as MantineActionIconProps,
  PolymorphicComponentProps,
} from "@mantine/core";
import type { ElementType } from "react";

export type BasePlayerToggleInput = Omit<MantineActionIconProps, "children"> & {
  /** Whether playback is running */
  playing?: boolean;
};

export type PlayerToggleInput<C extends ElementType = "button"> =
  PolymorphicComponentProps<C, BasePlayerToggleInput>;

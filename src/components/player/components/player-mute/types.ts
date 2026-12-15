import type {
  ActionIconProps as MantineActionIconProps,
  PolymorphicComponentProps,
} from "@mantine/core";
import type { ElementType } from "react";

export type BasePlayerMuteInput = Omit<MantineActionIconProps, "children"> & {
  /** Whether the sound is muted */
  muted?: boolean;
};

export type PlayerMuteInput<C extends ElementType = "button"> =
  PolymorphicComponentProps<C, BasePlayerMuteInput>;

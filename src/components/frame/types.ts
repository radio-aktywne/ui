import type { AppShellProps as MantineAppShellProps } from "@mantine/core";
import type { ReactNode } from "react";

export type FrameInput = MantineAppShellProps & {
  /** Brand of the app */
  brand?: ReactNode;

  /** Navigation of the app */
  navigation?: ReactNode;
};

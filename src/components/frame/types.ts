import type { AppShellProps as MantineAppShellProps } from "@mantine/core";
import type { ReactNode } from "react";

export type FrameInput = Omit<MantineAppShellProps, "footer"> & {
  /** Brand of the app */
  brand?: ReactNode;

  /** Footer of the app */
  footer?: ReactNode;

  /** Navigation of the app */
  navigation?: ReactNode;
};

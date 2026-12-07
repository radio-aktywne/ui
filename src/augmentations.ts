import type { MantineColor } from "@mantine/core";

type Colors = {
  /** Color of errors */
  error: MantineColor;
};

declare module "@mantine/core" {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface MantineThemeOther {
    /** Colors with a meaning */
    colors: Colors;
  }
}

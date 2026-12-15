import type { BoxProps, ElementProps } from "@mantine/core";
import type { ReactNode } from "react";

type Detail = {
  /** Label of the detail */
  label: ReactNode;

  /** Value of the detail */
  value: ReactNode;
};

export type ReadingInput = ElementProps<"div"> &
  Omit<BoxProps, "children"> & {
    /** Content beside the text, on the right */
    aside?: ReactNode;

    /** Text to read */
    children?: ReactNode;

    /** Details beside the text, on the left */
    details?: Detail[];
  };

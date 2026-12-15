import type {
  TextProps as MantineTextProps,
  PolymorphicComponentProps,
} from "@mantine/core";
import type { ElementType } from "react";

export type BasePlayerTimeInput = MantineTextProps;

export type PlayerTimeInput<C extends ElementType = "p"> =
  PolymorphicComponentProps<C, BasePlayerTimeInput>;

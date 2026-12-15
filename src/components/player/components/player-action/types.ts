import type {
  UnstyledButtonProps as MantineUnstyledButtonProps,
  PolymorphicComponentProps,
} from "@mantine/core";
import type { ElementType } from "react";

export type BasePlayerActionInput = MantineUnstyledButtonProps;

export type PlayerActionInput<C extends ElementType = "button"> =
  PolymorphicComponentProps<C, BasePlayerActionInput>;

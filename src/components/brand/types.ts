import type {
  UnstyledButtonProps as MantineUnstyledButtonProps,
  PolymorphicComponentProps,
} from "@mantine/core";
import type { ElementType } from "react";

export type BaseBrandInput = Omit<MantineUnstyledButtonProps, "children">;

export type BrandInput<C extends ElementType = "a"> = PolymorphicComponentProps<
  C,
  BaseBrandInput
>;

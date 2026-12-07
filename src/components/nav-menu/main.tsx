"use client";

import {
  AccordionChevron as MantineAccordionChevron,
  Menu as MantineMenu,
  NavLink as MantineNavLink,
} from "@mantine/core";

import type { NavMenuInput } from "./types";

/** Navigation link opening a menu */
export function NavMenu({ children, label, ...input }: NavMenuInput) {
  return (
    <MantineMenu position="bottom-end" {...input}>
      <MantineMenu.Target>
        <MantineNavLink
          component="button"
          label={label}
          rightSection={<MantineAccordionChevron />}
        />
      </MantineMenu.Target>
      <MantineMenu.Dropdown>{children}</MantineMenu.Dropdown>
    </MantineMenu>
  );
}

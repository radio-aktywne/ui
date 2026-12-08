"use client";

import { Menu as MantineMenu, NavLink as MantineNavLink } from "@mantine/core";
import { TbChevronDown } from "react-icons/tb";

import type { NavMenuInput } from "./types";

import classes from "./styles.module.css";

/** Navigation link opening a menu */
export function NavMenu({ children, label, ...input }: NavMenuInput) {
  return (
    <MantineMenu position="bottom-end" {...input}>
      <MantineMenu.Target>
        <MantineNavLink
          className={classes.target}
          component="button"
          label={label}
          rightSection={<TbChevronDown className={classes.chevron} />}
        />
      </MantineMenu.Target>
      <MantineMenu.Dropdown>{children}</MantineMenu.Dropdown>
    </MantineMenu>
  );
}

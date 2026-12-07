"use client";

import {
  Group as MantineGroup,
  Text as MantineText,
  Title as MantineTitle,
} from "@mantine/core";
import clsx from "clsx";

import type { PageHeaderInput } from "./types";

import classes from "./styles.module.css";

/** Header of a page */
export function PageHeader({
  actions,
  className,
  description,
  title,
  ...input
}: PageHeaderInput) {
  return (
    <MantineGroup
      className={clsx(classes.root, className)}
      wrap="nowrap"
      {...input}
    >
      <MantineGroup align="baseline" gap="md" wrap="nowrap">
        <MantineTitle lineClamp={1} order={3}>
          {title}
        </MantineTitle>
        {description && (
          <MantineText lineClamp={1} variant="meta">
            {description}
          </MantineText>
        )}
      </MantineGroup>
      {actions && (
        <MantineGroup gap="sm" wrap="nowrap">
          {actions}
        </MantineGroup>
      )}
    </MantineGroup>
  );
}

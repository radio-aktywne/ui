"use client";

import {
  Button as MantineButton,
  Group as MantineGroup,
  Text as MantineText,
} from "@mantine/core";
import { usePagination } from "@mantine/hooks";

import type { PagerInput } from "./types";

/** Pagination with previous and next buttons */
export function Pager({
  label,
  nextLabel,
  onChange,
  previousLabel,
  total,
  value,
  ...input
}: PagerInput) {
  const pagination = usePagination({
    onChange: onChange,
    page: value,
    total: total,
  });

  return (
    <MantineGroup justify="space-between" wrap="nowrap" {...input}>
      <MantineButton
        disabled={pagination.active <= 1}
        onClick={pagination.previous}
        variant="outline"
      >
        ← {previousLabel}
      </MantineButton>
      {label && <MantineText variant="meta">{label}</MantineText>}
      <MantineButton
        disabled={pagination.active >= total}
        onClick={pagination.next}
        variant="outline"
      >
        {nextLabel} →
      </MantineButton>
    </MantineGroup>
  );
}

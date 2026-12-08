"use client";

import type { ElementType } from "react";

import {
  getThemeColor,
  Box as MantineBox,
  Text as MantineText,
  useMantineTheme,
} from "@mantine/core";
import clsx from "clsx";
import { Fragment } from "react";

import type { CalendarInput } from "./types";

import { dayjs } from "../../vars/dayjs";
import { TableGrid } from "../table-grid";
import { CalendarItem } from "./components/calendar-item";
import { constants } from "./constants";
import classes from "./styles.module.css";

/** Calendar displaying a week */
export function Calendar<C extends ElementType = "div">({
  children,
  className,
  color = "ra-red",
  current,
  grow = true,
  now,
  style,
  ...input
}: CalendarInput<C>) {
  const theme = useMantineTheme();

  const localNow = dayjs(now).local();
  const localCurrent = dayjs(current ?? now).local();

  const weekStart = localCurrent.startOf("week");
  const days = [...Array(7).keys()].map((i) => weekStart.add(i, "day"));

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <TableGrid<any>
      cellHeight="minmax(var(--mantine-spacing-xl), 1fr)"
      cellWidth="minmax(0, 1fr)"
      className={className}
      columns={days.length}
      grow={grow}
      rows={constants.hours.length}
      style={{
        ...style,
        "--calendar-color": getThemeColor(color, theme),
      }}
      {...input}
    >
      <TableGrid.Corner />
      {days.map((day, i) => {
        const today = day.isSame(localNow, "day");

        return (
          <TableGrid.ColumnsHeader
            className={clsx(classes["columns-header"], today && classes.today)}
            key={i}
          >
            <MantineText c={today ? color : undefined} variant="meta">
              {day.format("dd D.MM")}
            </MantineText>
          </TableGrid.ColumnsHeader>
        );
      })}
      {constants.hours.map((hour, i) => (
        <Fragment key={i}>
          <TableGrid.RowsHeader className={classes["rows-header"]}>
            <MantineText variant="meta">
              {hour.toString().padStart(2, "0")}
            </MantineText>
          </TableGrid.RowsHeader>
          {days.map((_, j) => (
            <TableGrid.Cell
              className={clsx(
                classes.cell,
                i === 0 && classes["first-row"],
                i === constants.hours.length - 1 && classes["last-row"],
                j === days.length - 1 && classes["last-column"],
              )}
              key={`${i}-${j}`}
            />
          ))}
        </Fragment>
      ))}
      {localNow.isSame(localCurrent, "week") && (
        <MantineBox
          className={classes.indicator}
          style={{
            "--day": localNow.weekday() + 1,
            "--hour": localNow.hour(),
            "--minute": localNow.minute(),
          }}
        />
      )}
      {children}
    </TableGrid>
  );
}

Calendar.Item = CalendarItem;

"use client";

import {
  ActionIcon,
  AppShell,
  Avatar,
  Badge,
  Blockquote,
  Button,
  Center,
  Checkbox,
  CheckboxIndicator,
  CloseButton,
  Code,
  ColorSwatch,
  createTheme,
  defaultVariantColorsResolver,
  Divider,
  Drawer,
  EmptyState,
  Fieldset,
  getThemeColor,
  Image,
  Input,
  InputWrapper,
  Loader,
  Menu,
  Modal,
  MultiSelect,
  NavLink,
  Notification,
  NumberInput,
  Pagination,
  Pill,
  Popover,
  Radio,
  RadioIndicator,
  rem,
  Select,
  Slider,
  Switch,
  Table,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";
import { CalendarHeader } from "@mantine/dates";
import { Notifications } from "@mantine/notifications";
import {
  TbCheck,
  TbChevronDown,
  TbChevronLeft,
  TbChevronRight,
  TbChevronsLeft,
  TbChevronsRight,
  TbMinus,
  TbX,
} from "react-icons/tb";

import { constants } from "../../constants";
import actionIconClasses from "./ActionIcon.module.css";
import appShellClasses from "./AppShell.module.css";
import badgeClasses from "./Badge.module.css";
import blockquoteClasses from "./Blockquote.module.css";
import buttonClasses from "./Button.module.css";
import centerClasses from "./Center.module.css";
import checkboxClasses from "./Checkbox.module.css";
import checkboxIndicatorClasses from "./CheckboxIndicator.module.css";
import closeButtonClasses from "./CloseButton.module.css";
import codeClasses from "./Code.module.css";
import codeHighlightClasses from "./CodeHighlight.module.css";
import colorSwatchClasses from "./ColorSwatch.module.css";
import dividerClasses from "./Divider.module.css";
import drawerClasses from "./Drawer.module.css";
import emptyStateClasses from "./EmptyState.module.css";
import fieldsetClasses from "./Fieldset.module.css";
import imageClasses from "./Image.module.css";
import inputClasses from "./Input.module.css";
import inputWrapperClasses from "./InputWrapper.module.css";
import loaderClasses from "./Loader.module.css";
import menuClasses from "./Menu.module.css";
import modalClasses from "./Modal.module.css";
import navLinkClasses from "./NavLink.module.css";
import notificationClasses from "./Notification.module.css";
import notificationsClasses from "./Notifications.module.css";
import numberInputClasses from "./NumberInput.module.css";
import paginationClasses from "./Pagination.module.css";
import popoverClasses from "./Popover.module.css";
import radioClasses from "./Radio.module.css";
import radioIndicatorClasses from "./RadioIndicator.module.css";
import selectClasses from "./Select.module.css";
import sliderClasses from "./Slider.module.css";
import switchClasses from "./Switch.module.css";
import tableClasses from "./Table.module.css";
import textClasses from "./Text.module.css";
import titleClasses from "./Title.module.css";
import tooltipClasses from "./Tooltip.module.css";

export const theme = createTheme({
  autoContrast: constants.theme.autoContrast,
  black: constants.theme.black,
  colors: constants.theme.colors,

  components: {
    ActionIcon: ActionIcon.extend({
      classNames: {
        root: actionIconClasses.root,
      },

      defaultProps: {
        size: "input-sm",
        variant: "transparent",
      },
    }),

    AppShell: AppShell.extend({
      classNames: {
        header: appShellClasses.header,
        main: appShellClasses.main,
      },

      defaultProps: {
        header: {
          height: constants.frame.bar.height,
        },

        mode: "static",
        withBorder: false,
      },
    }),

    Avatar: Avatar.extend({
      defaultProps: {
        allowedInitialsColors: [
          "ra-blue",
          "ra-green",
          "ra-orange",
          "ra-pink",
          "ra-purple",
          "ra-red",
        ],
        color: "initials",
        radius: constants.theme.defaultRadius,
      },
    }),

    Badge: Badge.extend({
      classNames: {
        root: badgeClasses.root,
      },

      defaultProps: {
        radius: constants.theme.defaultRadius,

        variant: "filled",
      },
    }),

    Blockquote: Blockquote.extend({
      classNames: {
        root: blockquoteClasses.root,
      },
    }),

    Button: Button.extend({
      classNames: {
        label: buttonClasses.label,
        root: buttonClasses.root,
      },
    }),

    CalendarHeader: CalendarHeader.extend({
      defaultProps: {
        nextIcon: <TbChevronRight />,
        previousIcon: <TbChevronLeft />,
      },
    }),

    Center: Center.extend({
      classNames: {
        root: centerClasses.root,
      },
    }),

    Checkbox: Checkbox.extend({
      classNames: {
        icon: checkboxClasses.icon,
        input: checkboxClasses.input,
      },

      defaultProps: {
        icon: ({ indeterminate, ...input }) =>
          indeterminate ? <TbMinus {...input} /> : <TbCheck {...input} />,
      },
    }),

    CheckboxIndicator: CheckboxIndicator.extend({
      classNames: {
        icon: checkboxIndicatorClasses.icon,
        indicator: checkboxIndicatorClasses.indicator,
      },

      defaultProps: {
        icon: ({ indeterminate, ...input }) =>
          indeterminate ? <TbMinus {...input} /> : <TbCheck {...input} />,
      },
    }),

    CloseButton: CloseButton.extend({
      classNames: {
        root: closeButtonClasses.root,
      },

      defaultProps: {
        icon: <TbX />,
        variant: "transparent",
      },
    }),

    Code: Code.extend({
      classNames: {
        root: codeClasses.root,
      },
    }),

    CodeHighlight: {
      classNames: {
        codeHighlight: codeHighlightClasses["code-highlight"],
      },
    },

    ColorSwatch: ColorSwatch.extend({
      classNames: {
        alphaOverlay: colorSwatchClasses["alpha-overlay"],
        shadowOverlay: colorSwatchClasses["shadow-overlay"],
      },

      defaultProps: {
        radius: constants.theme.defaultRadius,
        size: "var(--mantine-spacing-xs)",
        withShadow: false,
      },
    }),

    Divider: Divider.extend({
      classNames: {
        root: dividerClasses.root,
      },

      vars: (_, { variant }) => ({
        label: {},
        root: variant === "strong" ? { "--divider-border-style": "solid" } : {},
      }),
    }),

    Drawer: Drawer.extend({
      classNames: {
        body: drawerClasses.body,
        content: drawerClasses.content,
        header: drawerClasses.header,
        title: drawerClasses.title,
      },

      defaultProps: {
        overlayProps: {
          backgroundOpacity: 0.6,
          color: "var(--mantine-color-black)",
        },
      },
    }),

    EmptyState: EmptyState.extend({
      classNames: {
        root: emptyStateClasses.root,
        title: emptyStateClasses.title,
      },
    }),

    Fieldset: Fieldset.extend({
      classNames: {
        legend: fieldsetClasses.legend,
      },

      defaultProps: {
        variant: "unstyled",
      },
    }),

    Image: Image.extend({
      classNames: {
        root: imageClasses.root,
      },
    }),

    Input: Input.extend({
      classNames: {
        input: inputClasses.input,
        wrapper: inputClasses.wrapper,
      },

      defaultProps: {
        variant: "filled",
      },
    }),

    InputWrapper: InputWrapper.extend({
      classNames: {
        error: inputWrapperClasses.error,
        label: inputWrapperClasses.label,
      },
    }),

    Loader: Loader.extend({
      classNames: {
        root: loaderClasses.root,
      },

      defaultProps: {
        type: "dots",
      },
    }),

    Menu: Menu.extend({
      classNames: {
        divider: menuClasses.divider,
        dropdown: menuClasses.dropdown,
        item: menuClasses.item,
        itemSection: menuClasses["item-section"],
      },
    }),

    Modal: Modal.extend({
      classNames: {
        body: modalClasses.body,
        content: modalClasses.content,
      },

      defaultProps: {
        centered: true,

        overlayProps: {
          backgroundOpacity: 0.6,
          color: "var(--mantine-color-black)",
        },

        size: "lg",
        withCloseButton: false,
      },
    }),

    MultiSelect: MultiSelect.extend({
      defaultProps: {
        rightSection: <TbChevronDown />,
      },
    }),

    NavLink: NavLink.extend({
      classNames: {
        label: navLinkClasses.label,
        root: navLinkClasses.root,
      },

      vars: (theme, { color }) => ({
        children: {},
        root: {
          "--nl-color": color ? getThemeColor(color, theme) : undefined,
        },
      }),
    }),

    Notification: Notification.extend({
      classNames: {
        body: notificationClasses.body,
        icon: notificationClasses.icon,
        root: notificationClasses.root,
        title: notificationClasses.title,
      },
    }),

    Notifications: Notifications.extend({
      classNames: {
        root: notificationsClasses.root,
      },

      defaultProps: {
        position: "top-center",
      },

      styles: {
        root: {
          "--notifications-bar-height": constants.frame.bar.height,
        },
      },
    }),

    NumberInput: NumberInput.extend({
      classNames: {
        control: numberInputClasses.control,
        controls: numberInputClasses.controls,
      },
    }),

    Pagination: Pagination.extend({
      classNames: {
        control: paginationClasses.control,
        root: paginationClasses.root,
      },

      defaultProps: {
        firstIcon: TbChevronsLeft,
        lastIcon: TbChevronsRight,
        nextIcon: TbChevronRight,
        previousIcon: TbChevronLeft,
        withEdges: true,
      },
    }),

    Pill: Pill.extend({
      defaultProps: {
        radius: constants.theme.defaultRadius,
      },
    }),

    Popover: Popover.extend({
      classNames: {
        dropdown: popoverClasses.dropdown,
      },
    }),

    Radio: Radio.extend({
      classNames: {
        icon: radioClasses.icon,
        radio: radioClasses.radio,
      },

      defaultProps: {
        radius: constants.theme.defaultRadius,
      },
    }),

    RadioIndicator: RadioIndicator.extend({
      classNames: {
        icon: radioIndicatorClasses.icon,
        indicator: radioIndicatorClasses.indicator,
      },

      defaultProps: {
        radius: constants.theme.defaultRadius,
      },
    }),

    Select: Select.extend({
      classNames: {
        option: selectClasses.option,
      },

      defaultProps: {
        rightSection: <TbChevronDown />,
      },
    }),

    Slider: Slider.extend({
      classNames: {
        label: sliderClasses.label,
        root: sliderClasses.root,
        thumb: sliderClasses.thumb,
      },

      defaultProps: {
        radius: constants.theme.defaultRadius,
      },
    }),

    Switch: Switch.extend({
      classNames: {
        thumb: switchClasses.thumb,
        track: switchClasses.track,
      },

      defaultProps: {
        radius: constants.theme.defaultRadius,
        withThumbIndicator: false,
      },
    }),

    Table: Table.extend({
      classNames: {
        table: tableClasses.table,
        td: tableClasses.td,
        th: tableClasses.th,
        thead: tableClasses.thead,
        tr: tableClasses.tr,
      },

      defaultProps: {
        layout: "fixed",
        stickyHeader: true,
        tabularNums: true,
      },
    }),

    Text: Text.extend({
      classNames: {
        root: textClasses.root,
      },
    }),

    Title: Title.extend({
      classNames: {
        root: titleClasses.root,
      },
    }),

    Tooltip: Tooltip.extend({
      classNames: {
        tooltip: tooltipClasses.tooltip,
      },
    }),
  },

  cursorType: constants.theme.cursorType,
  defaultGradient: constants.theme.defaultGradient,
  defaultRadius: constants.theme.defaultRadius,
  fontFamily: constants.theme.fontFamily,
  fontFamilyMonospace: constants.theme.fontFamilyMonospace,
  fontSizes: constants.theme.fontSizes,
  headings: constants.theme.headings,
  lineHeights: constants.theme.lineHeights,
  luminanceThreshold: constants.theme.luminanceThreshold,
  other: constants.theme.other,
  primaryColor: constants.theme.primaryColor,
  primaryShade: constants.theme.primaryShade,
  radius: constants.theme.radius,
  respectReducedMotion: constants.theme.respectReducedMotion,
  shadows: constants.theme.shadows,
  variantColorResolver: (input) => {
    const color =
      input.color === input.theme.primaryColor
        ? "var(--mantine-primary-color-filled)"
        : getThemeColor(input.color, input.theme);
    const resolved = defaultVariantColorsResolver(input);

    const text = "var(--mantine-color-text)";

    switch (input.variant) {
      case "default":
        return { ...resolved, border: `${rem(1)} solid transparent` };
      case "light":
      case "subtle":
        return { ...resolved, color: text };
      case "outline":
        return {
          ...resolved,
          background: "transparent",
          border: `${rem(2)} solid currentColor`,
          color: text,
          hover: "transparent",
          hoverColor: color,
        };
      case "transparent":
        return { ...resolved, color: text, hoverColor: color };
      default:
        return resolved;
    }
  },
  white: constants.theme.white,
});

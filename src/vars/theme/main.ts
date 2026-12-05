"use client";

import {
  ActionIcon,
  Checkbox,
  CheckboxIndicator,
  CheckIcon,
  Code,
  Container,
  createTheme,
  defaultVariantColorsResolver,
  Input,
  InputWrapper,
  Loader,
  Modal,
  Notification,
  Pagination,
  Paper,
  parseThemeColor,
  Radio,
  RadioIndicator,
  rem,
  Slider,
  Switch,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";

import { constants } from "../../constants";
import checkboxClasses from "./Checkbox.module.css";
import checkboxIndicatorClasses from "./CheckboxIndicator.module.css";
import inputClasses from "./Input.module.css";
import inputWrapperClasses from "./InputWrapper.module.css";
import loaderClasses from "./Loader.module.css";
import modalClasses from "./Modal.module.css";
import notificationClasses from "./Notification.module.css";
import paginationClasses from "./Pagination.module.css";
import paperClasses from "./Paper.module.css";
import radioClasses from "./Radio.module.css";
import radioIndicatorClasses from "./RadioIndicator.module.css";
import sliderClasses from "./Slider.module.css";
import switchClasses from "./Switch.module.css";
import textClasses from "./Text.module.css";
import titleClasses from "./Title.module.css";

export const theme = createTheme({
  autoContrast: constants.theme.autoContrast,
  black: constants.theme.black,
  colors: constants.theme.colors,

  components: {
    ActionIcon: ActionIcon.extend({
      defaultProps: {
        variant: "transparent",
      },
    }),

    Checkbox: Checkbox.extend({
      classNames: {
        icon: checkboxClasses.icon,
        input: checkboxClasses.input,
      },

      defaultProps: {
        radius: constants.theme.defaultRadius,
      },
    }),

    CheckboxIndicator: CheckboxIndicator.extend({
      classNames: {
        icon: checkboxIndicatorClasses.icon,
        indicator: checkboxIndicatorClasses.indicator,
      },
    }),

    Code: Code.extend({
      defaultProps: {
        bdrs: constants.theme.defaultRadius,
      },
    }),

    Container: Container.extend({
      defaultProps: {
        px: 0,
        py: 0,
      },
    }),

    Input: Input.extend({
      classNames: {
        wrapper: inputClasses.wrapper,
      },
      defaultProps: {
        variant: "filled",
      },
    }),

    InputWrapper: InputWrapper.extend({
      classNames: {
        error: inputWrapperClasses.error,
      },
    }),

    Loader: Loader.extend({
      classNames: {
        root: loaderClasses.root,
      },
    }),

    Modal: Modal.extend({
      classNames: {
        content: modalClasses.content,
        header: modalClasses.header,
        title: modalClasses.title,
      },

      defaultProps: {
        centered: true,

        overlayProps: {
          backgroundOpacity: 0.5,
          blur: 10,
        },

        shadow: "md",
      },
    }),

    Notification: Notification.extend({
      classNames: {
        body: notificationClasses.body,
        icon: notificationClasses.icon,
        root: notificationClasses.root,
      },
    }),

    Pagination: Pagination.extend({
      classNames: {
        control: paginationClasses.control,
      },

      defaultProps: {
        py: "calc(.0625rem * var(--mantine-scale))",
      },
    }),

    Paper: Paper.extend({
      classNames: {
        root: paperClasses.root,
      },

      defaultProps: {
        p: "xl",
      },
    }),

    Radio: Radio.extend({
      classNames: {
        icon: radioClasses.icon,
        radio: radioClasses.radio,
      },

      defaultProps: {
        icon: CheckIcon,
        radius: constants.theme.defaultRadius,
      },
    }),

    RadioIndicator: RadioIndicator.extend({
      classNames: {
        icon: radioIndicatorClasses.icon,
        indicator: radioIndicatorClasses.indicator,
      },

      defaultProps: {
        icon: CheckIcon,
        radius: constants.theme.defaultRadius,
      },
    }),

    Slider: Slider.extend({
      classNames: {
        label: sliderClasses.label,
        root: sliderClasses.root,
        thumb: sliderClasses.thumb,
      },

      defaultProps: {
        px: "calc(var(--slider-size) * 3.05)",
        py: "calc(2.25rem * var(--mantine-scale) + 0.525 * var(--mantine-spacing-xs) + 0.025 * var(--mantine-font-size-xs))",
        radius: 0,
        w: "100%",
      },
    }),

    Switch: Switch.extend({
      classNames: {
        track: switchClasses.track,
      },

      defaultProps: {
        radius: constants.theme.defaultRadius,
        withThumbIndicator: false,
      },
    }),

    Text: Text.extend({
      classNames: {
        root: textClasses.root,
      },
    }),

    ThemeIcon: ThemeIcon.extend({
      defaultProps: {
        variant: "default",
      },
    }),

    Title: Title.extend({
      classNames: {
        root: titleClasses.root,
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
  respectReducedMotion: constants.theme.respectReducedMotion,
  shadows: constants.theme.shadows,
  variantColorResolver: (input) => {
    const parsed = parseThemeColor({ color: input.color, theme: input.theme });
    const resolved = defaultVariantColorsResolver(input);

    if (input.variant === "default") {
      resolved.border = `${rem(1)} solid transparent`;
    } else if (
      input.variant === "light" &&
      parsed.isThemeColor &&
      parsed.shade === undefined
    ) {
      resolved.color = `var(--mantine-color-${parsed.color}-text)`;
    } else if (
      input.variant === "outline" &&
      parsed.isThemeColor &&
      parsed.shade === undefined
    ) {
      resolved.border = `${rem(1)} solid var(--mantine-color-${parsed.color}-filled)`;
      resolved.color = `var(--mantine-color-${parsed.color}-filled)`;
    } else if (
      input.variant === "subtle" &&
      parsed.isThemeColor &&
      parsed.shade === undefined
    ) {
      resolved.color = `var(--mantine-color-${parsed.color}-text)`;
    } else if (
      input.variant === "transparent" &&
      parsed.isThemeColor &&
      parsed.shade === undefined
    ) {
      resolved.color = `var(--mantine-color-${parsed.color}-filled)`;
    }

    return resolved;
  },

  white: constants.theme.white,
});

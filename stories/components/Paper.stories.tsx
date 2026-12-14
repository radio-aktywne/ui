import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Text } from "@mantine/core";

import { constants, Paper } from "../../src";

const meta = {
  args: {
    children: <Text>Content</Text>,
    h: "100%",
    p: "md",
    w: "100%",
  },
  argTypes: {
    color: {
      control: "select",
      options: Object.keys(constants.theme.colors),
    },
    shadowSize: {
      control: "radio",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
  },
  component: Paper,
  parameters: {
    controls: {
      include: ["color", "shadowSize"],
    },
  },
} satisfies Meta<typeof Paper<"div">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

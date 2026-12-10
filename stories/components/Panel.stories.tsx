import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Text } from "@mantine/core";

import { constants, Panel } from "../../src";

const meta = {
  args: {
    children: <Text p="md">Content</Text>,
    h: "100%",
    title: "Title",
    w: "100%",
  },
  argTypes: {
    color: {
      control: "select",
      options: Object.keys(constants.theme.colors),
    },
  },
  component: Panel,
  parameters: {
    controls: {
      include: ["color"],
    },
  },
} satisfies Meta<typeof Panel<"div">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Text } from "@mantine/core";

import { constants, SectionHeading } from "../../src";

const meta = {
  args: {
    actions: (
      <Text component="a" variant="meta">
        Link →
      </Text>
    ),
    title: "Title",
  },
  argTypes: {
    color: {
      control: "select",
      options: Object.keys(constants.theme.colors),
    },
  },
  component: SectionHeading,
  parameters: {
    controls: {
      include: ["color"],
    },
  },
} satisfies Meta<typeof SectionHeading>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

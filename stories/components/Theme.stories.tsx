import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Button } from "@mantine/core";

import { Theme } from "../../src";

const meta = {
  args: {
    children: <Button>Button</Button>,
    theme: { primaryColor: "ra-orange" },
  },
  component: Theme,
  parameters: {
    controls: {
      include: [],
    },
  },
} satisfies Meta<typeof Theme>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

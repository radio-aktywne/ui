import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Menu } from "@mantine/core";

import { NavMenu } from "../../src";

const meta = {
  args: {
    children: (
      <>
        <Menu.Item>One</Menu.Item>
        <Menu.Item>Two</Menu.Item>
      </>
    ),
    label: "Label",
  },
  component: NavMenu,
  parameters: {
    controls: {
      include: [],
    },
  },
} satisfies Meta<typeof NavMenu>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

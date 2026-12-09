import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Menu, NavLink, Text } from "@mantine/core";

import { Brand, Frame, NavMenu } from "../../src";

const meta = {
  args: {
    brand: <Brand />,
    children: <Text p="lg">Content</Text>,
    navigation: (
      <>
        <NavLink active={true} label="Label" />
        <NavLink label="Label" />
        <NavMenu label="Label">
          <Menu.Item>One</Menu.Item>
          <Menu.Item>Two</Menu.Item>
        </NavMenu>
      </>
    ),
  },
  component: Frame,
  parameters: {
    controls: {
      include: [],
    },
    preview: {
      layout: false,
    },
  },
} satisfies Meta<typeof Frame>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Menu, NavLink, Text } from "@mantine/core";

import { Brand, Frame, NavMenu, Player } from "../../src";

const meta = {
  args: {
    brand: <Brand />,
    children: <Text p="xl">Content</Text>,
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

export const Footer = {
  args: {
    footer: <Text variant="meta">Footer</Text>,
    mode: "fixed",
  },
} satisfies Story;

export const Dock = {
  args: {
    dock: (
      <Player>
        <Player.Toggle aria-label="Play" />
        <Player.Kicker>
          <Text variant="meta">Label</Text>
        </Player.Kicker>
        <Player.Title>Title</Player.Title>
      </Player>
    ),
    footer: <Text variant="meta">Footer</Text>,
    mode: "fixed",
  },
} satisfies Story;

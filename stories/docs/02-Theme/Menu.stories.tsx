import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Button, Menu } from "@mantine/core";

const meta = {
  args: {
    children: (
      <>
        <Menu.Target>
          <Button>Open</Button>
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Item>One</Menu.Item>
          <Menu.Item>Two</Menu.Item>
          <Menu.Item>Three</Menu.Item>
        </Menu.Dropdown>
      </>
    ),
  },
  component: Menu,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Menu>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

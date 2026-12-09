import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Group, NavLink } from "@mantine/core";

const meta = {
  args: {
    label: "Sample page",
  },
  component: NavLink,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  render: (input) => (
    <Group gap="xl">
      <NavLink {...input} active={true} />
      <NavLink {...input} active={true} color="ra-blue" />
      <NavLink {...input} />
    </Group>
  ),
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof NavLink<"a">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

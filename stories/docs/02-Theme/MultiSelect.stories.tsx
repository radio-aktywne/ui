import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { MultiSelect } from "@mantine/core";

const meta = {
  args: {
    data: ["One", "Two", "Three"],
    defaultValue: ["One", "Two"],
    label: "Choose some options",
  },
  component: MultiSelect,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof MultiSelect>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

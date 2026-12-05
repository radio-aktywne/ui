import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Table } from "@mantine/core";

const meta = {
  args: {
    data: {
      body: [
        ["Sample text", "Sample text"],
        ["Sample text", "Sample text"],
      ],
      head: ["Column", "Column"],
    },
  },
  component: Table,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Table>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

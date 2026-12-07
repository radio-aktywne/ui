import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Button, Tooltip } from "@mantine/core";

const meta = {
  args: {
    children: <Button>Hover</Button>,
    label: "Sample label",
  },
  component: Tooltip,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Tooltip>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

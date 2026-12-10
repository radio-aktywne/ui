import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Notification } from "@mantine/core";

const meta = {
  args: {
    children: "Sample message",
  },
  component: Notification,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Notification>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

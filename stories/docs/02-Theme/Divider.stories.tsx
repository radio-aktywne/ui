import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Divider } from "@mantine/core";

const meta = {
  args: {
    w: "100%",
  },
  component: Divider,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Divider>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

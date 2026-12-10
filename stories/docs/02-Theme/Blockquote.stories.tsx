import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Blockquote } from "@mantine/core";

const meta = {
  args: {
    children: "The quick brown fox jumps over the lazy dog",
  },
  component: Blockquote,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Blockquote>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

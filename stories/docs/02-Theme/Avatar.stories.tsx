import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Avatar } from "@mantine/core";

const meta = {
  args: {
    name: "Sample Name",
    size: "xl",
  },
  component: Avatar,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Avatar<"div">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

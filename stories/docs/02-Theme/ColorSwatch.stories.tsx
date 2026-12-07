import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { ColorSwatch } from "@mantine/core";

const meta = {
  args: {
    color: "var(--mantine-primary-color-filled)",
  },
  component: ColorSwatch,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof ColorSwatch<"div">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

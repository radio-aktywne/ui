import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Divider } from "@mantine/core";

import { Variants } from "../../utils/Variants";

const meta = {
  args: {
    w: "20rem",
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
  render: (input) => (
    <Variants
      component={Divider}
      property="variant"
      rest={input}
      values={(["dashed", "dotted", "solid", "strong"] as const).map(
        (variant) => ({ label: variant, value: variant }),
      )}
    />
  ),
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Divider>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

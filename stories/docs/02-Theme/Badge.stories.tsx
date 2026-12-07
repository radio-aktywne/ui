import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Badge } from "@mantine/core";

import { Variants } from "../../utils/Variants";

const meta = {
  args: {
    children: "Sample text",
  },
  component: Badge,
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
      component={Badge<"div">}
      property="variant"
      rest={input}
      values={(["default", "dot", "filled", "light", "outline"] as const).map(
        (variant) => ({ label: variant, value: variant }),
      )}
    />
  ),
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Badge<"div">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

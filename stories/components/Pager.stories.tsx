import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { useArgs } from "storybook/preview-api";

import { Pager } from "../../src";

const meta = {
  args: {
    nextLabel: "Next",
    previousLabel: "Previous",
    total: 3,
    value: 1,
  },
  component: Pager,
  parameters: {
    controls: {
      include: ["total", "value"],
    },
  },
  render: (input) => {
    const [, updateArgs] = useArgs<typeof input>();

    return (
      <Pager
        {...input}
        label={`Page ${input.value} of ${input.total}`}
        onChange={(value) => updateArgs({ value: value })}
      />
    );
  },
} satisfies Meta<typeof Pager>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

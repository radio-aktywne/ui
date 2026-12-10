import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { constants, Kicker } from "../../src";

const meta = {
  args: {
    children: "Label",
  },
  argTypes: {
    color: {
      control: "select",
      options: Object.keys(constants.theme.colors),
    },
  },
  component: Kicker,
  parameters: {
    controls: {
      include: ["color"],
    },
  },
} satisfies Meta<typeof Kicker>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

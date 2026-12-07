import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Brand } from "../../src";

const meta = {
  component: Brand,
  parameters: {
    controls: {
      include: [],
    },
  },
} satisfies Meta<typeof Brand<"a">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Button, EmptyState } from "@mantine/core";

const meta = {
  args: {
    description: "The quick brown fox jumps over the lazy dog",
    title: "Sample title",
  },
  component: EmptyState,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  render: (input) => (
    <EmptyState {...input}>
      <EmptyState.Actions>
        <Button variant="outline">Action</Button>
      </EmptyState.Actions>
    </EmptyState>
  ),
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof EmptyState>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

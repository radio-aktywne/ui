import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { AppShell, Text } from "@mantine/core";

const meta = {
  args: {
    children: (
      <>
        <AppShell.Header>
          <Text>Sample text</Text>
        </AppShell.Header>
        <AppShell.Main>
          <Text p="lg">Sample content</Text>
        </AppShell.Main>
      </>
    ),
    h: "20rem",
  },
  component: AppShell,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
    preview: {
      layout: false,
    },
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof AppShell>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Button, Drawer } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

const meta = {
  args: {
    children: "Sample content",
    onClose: () => {
      return;
    },
    opened: false,
    title: "Sample title",
  },
  component: Drawer,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  render: ({ onClose, ...input }) => {
    const [opened, { close, open }] = useDisclosure(false);

    return (
      <>
        <Drawer
          {...input}
          onClose={() => {
            onClose();
            close();
          }}
          opened={opened}
        />
        <Button onClick={open}>Open</Button>
      </>
    );
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Drawer>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

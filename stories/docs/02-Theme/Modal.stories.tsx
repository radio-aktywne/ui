import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Button, Modal, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useCallback } from "react";

import { Panel } from "../../../src";

const meta = {
  args: {
    onClose: () => {
      return;
    },
    opened: false,
  },
  component: Modal,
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

    const handleClose = useCallback(() => {
      onClose();
      close();
    }, [close, onClose]);

    return (
      <>
        <Modal {...input} onClose={handleClose} opened={opened}>
          <Panel actions={<Modal.CloseButton />} title="Sample title">
            <Text p="md">Sample content</Text>
          </Panel>
        </Modal>
        <Button onClick={open}>Open</Button>
      </>
    );
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Modal>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

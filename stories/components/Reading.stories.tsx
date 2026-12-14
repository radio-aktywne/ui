import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Center, Text } from "@mantine/core";

import { Reading } from "../../src";

const meta = {
  args: {
    aside: <Text variant="meta">Aside</Text>,
    children: (
      <>
        <Text size="lg">The quick brown fox jumps over the lazy dog</Text>
        <Text component="h2" fw="bold" size="xl">
          Heading
        </Text>
        <Text size="lg">The quick brown fox jumps over the lazy dog</Text>
      </>
    ),
    details: [
      {
        label: "Label",
        value: (
          <Text component="span" inherit={true}>
            Value
          </Text>
        ),
      },
      {
        label: "Label",
        value: (
          <Text component="a" inherit={true}>
            Value
          </Text>
        ),
      },
      {
        label: "Label",
        value: (
          <>
            <Text component="a" inherit={true}>
              Value
            </Text>
            {", "}
            <Text component="a" inherit={true}>
              Value
            </Text>
          </>
        ),
      },
    ],
  },
  component: Reading,
  parameters: {
    controls: {
      include: [],
    },
    preview: {
      layout: false,
    },
  },
  render: (input) => (
    <Center h="100%">
      <Reading {...input} w="100%" />
    </Center>
  ),
} satisfies Meta<typeof Reading>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

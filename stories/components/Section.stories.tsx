import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Center, Text } from "@mantine/core";

import { Section, SectionHeading } from "../../src";

const meta = {
  args: {
    children: (
      <>
        <SectionHeading title="Title" />
        <Text>Content</Text>
      </>
    ),
  },
  component: Section,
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
      <Section {...input} w="100%" />
    </Center>
  ),
} satisfies Meta<typeof Section>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

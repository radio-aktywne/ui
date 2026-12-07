import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Box, Container, Text } from "@mantine/core";

import { constants, Panel } from "../../src";

const meta = {
  args: {
    children: <Text p="md">Content</Text>,
    h: "100%",
    title: "Title",
    w: "100%",
  },
  argTypes: {
    color: {
      control: "select",
      options: Object.keys(constants.theme.colors),
    },
  },
  component: Panel,
  parameters: {
    controls: {
      include: ["color"],
    },
    preview: {
      layout: false,
    },
  },
  render: (input) => (
    <Box h="100%" px="xl" py="xl" w="100%">
      <Container h="100%" w="100%">
        <Panel {...input} />
      </Container>
    </Box>
  ),
} satisfies Meta<typeof Panel<"div">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

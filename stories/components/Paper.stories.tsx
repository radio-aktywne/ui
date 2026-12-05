import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Box, Container, Text } from "@mantine/core";

import { constants, Paper } from "../../src";

const meta = {
  args: {
    children: <Text>Content</Text>,
    h: "100%",
    p: "md",
    w: "100%",
  },
  argTypes: {
    shadowColor: {
      control: "select",
      options: Object.keys(constants.theme.colors),
    },
    shadowSize: {
      control: "radio",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
  },
  component: Paper,
  parameters: {
    controls: {
      include: ["shadowColor", "shadowSize"],
    },
    preview: {
      layout: false,
    },
  },
  render: (input) => (
    <Box h="100%" px="xl" py="xl" w="100%">
      <Container h="100%" w="100%">
        <Paper {...input} />
      </Container>
    </Box>
  ),
} satisfies Meta<typeof Paper<"div">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

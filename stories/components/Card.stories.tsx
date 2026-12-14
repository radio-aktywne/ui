import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Container, Image, Text } from "@mantine/core";

import { Card, constants, Cover } from "../../src";

const meta = {
  args: {
    children: (
      <Text lineClamp={2} size="lg">
        Description of the content
      </Text>
    ),
    component: "a",
    cover: (
      <Cover ratio={3 / 2}>
        <Image alt="" src="https://picsum.photos/1200/800" />
      </Cover>
    ),
    kicker: (
      <Text component="a" variant="meta">
        Label
      </Text>
    ),
    title: "Title",
  },
  argTypes: {
    color: {
      control: "select",
      options: Object.keys(constants.theme.colors),
    },
    size: {
      control: "radio",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
  },
  component: Card,
  parameters: {
    controls: {
      include: ["color", "size"],
    },
  },
  render: (input) => (
    <Container size="xs" w="100%">
      <Card {...input} />
    </Container>
  ),
} satisfies Meta<typeof Card<"a">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

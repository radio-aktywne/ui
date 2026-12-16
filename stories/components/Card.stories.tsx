import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { ActionIcon, Container, Image, Text } from "@mantine/core";
import { TbPlayerPlayFilled } from "react-icons/tb";

import { Card, constants, Cover } from "../../src";

const meta = {
  args: {
    action: (
      <ActionIcon aria-label="Play" size="xl" variant="filled">
        <TbPlayerPlayFilled size="50%" />
      </ActionIcon>
    ),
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

export const Horizontal = {
  args: {
    children: (
      <Text lineClamp={1} size="lg">
        Description of the content
      </Text>
    ),
    cover: (
      <Cover ratio={1}>
        <Image alt="" src="https://picsum.photos/800" />
      </Cover>
    ),
    orientation: "horizontal",
  },
  render: (input) => (
    <Container size="md" w="100%">
      <Card {...input} />
    </Container>
  ),
} satisfies Story;

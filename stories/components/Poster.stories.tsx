import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Image, Text, Title } from "@mantine/core";

import { Cover, Kicker, Poster } from "../../src";

const meta = {
  args: {
    children: (
      <>
        <Kicker>Label</Kicker>
        <Title>Title</Title>
        <Text size="xl">Description of the content</Text>
      </>
    ),
  },
  component: Poster,
  parameters: {
    controls: {
      include: [],
    },
    preview: {
      layout: false,
    },
  },
} satisfies Meta<typeof Poster>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

export const Detail = {
  args: {
    cover: (
      <Cover shadow="lg">
        <Image alt="" src="https://picsum.photos/1200/800" />
      </Cover>
    ),
  },
  argTypes: {
    size: {
      control: "radio",
      options: ["lg", "sm"],
    },
  },
  parameters: {
    controls: {
      include: ["size"],
    },
  },
} satisfies Story;

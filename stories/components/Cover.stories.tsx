import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Container, Image } from "@mantine/core";

import { constants, Cover } from "../../src";

const meta = {
  args: {
    children: <Image alt="" src="https://picsum.photos/1200/800" />,
  },
  argTypes: {
    color: {
      control: "select",
      options: Object.keys(constants.theme.colors),
    },
    ratio: {
      control: "number",
    },
    shadowSize: {
      control: "radio",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
  },
  component: Cover,
  parameters: {
    controls: {
      include: ["color", "ratio", "shadowSize"],
    },
  },
  render: (input) => (
    <Container size="xs" w="100%">
      <Cover {...input} />
    </Container>
  ),
} satisfies Meta<typeof Cover>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

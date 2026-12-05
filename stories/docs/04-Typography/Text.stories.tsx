import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Text } from "@mantine/core";

import { Variants } from "../../utils/Variants";

const meta = {
  args: {
    children: "The quick brown fox jumps over the lazy dog",
  },
  component: Text,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Text<"p">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Sizes = {
  render: (input) => (
    <Variants
      align="baseline"
      component={Text<"p">}
      property="size"
      rest={{
        ...input,
        style: {
          overflow: "hidden",
          textAlign: "start",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        },
      }}
      values={(["xs", "sm", "md", "lg", "xl"] as const).map((size) => ({
        label: size,
        value: size,
      }))}
    />
  ),
} satisfies Story;

export const Weights = {
  render: (input) => (
    <Variants
      align="baseline"
      component={Text<"p">}
      property="fw"
      rest={{
        ...input,
        style: {
          overflow: "hidden",
          textAlign: "start",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        },
      }}
      values={([400, 700] as const).map((weight) => ({
        label: weight.toString(),
        value: weight,
      }))}
    />
  ),
} satisfies Story;

export const Meta = {
  args: {
    variant: "meta",
  },
  render: (input) => (
    <Text
      {...input}
      style={{
        overflow: "hidden",
        textAlign: "start",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
      }}
    />
  ),
} satisfies Story;

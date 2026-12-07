import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Fieldset, Stack, Text, TextInput } from "@mantine/core";

const meta = {
  args: {
    legend: "Section",
  },
  component: Fieldset,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  render: (input) => (
    <Fieldset {...input}>
      <Stack gap="sm">
        <Text>What the fields in this section are for.</Text>
        <TextInput label="Type something" />
      </Stack>
    </Fieldset>
  ),
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Fieldset>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Text } from "@mantine/core";

import type { PageInput } from "../../src";

import { Page, PageHeader, Panel } from "../../src";

const meta = {
  args: {
    columns: "1fr 1fr",
  },
  argTypes: {
    columns: {
      control: "select",
      options: ["1fr", "1fr 1fr", "1fr 1fr 1fr", "1fr 2fr", "1fr 3fr"],
    },
  },
  component: Page,
  parameters: {
    controls: {
      include: ["columns"],
    },
    preview: {
      layout: false,
    },
  },
  render: (input) => (
    <Page {...input}>
      <PageHeader title="Title" />
      {input.columns?.split(" ").map((_, index) => (
        <Panel key={index} title="Title">
          <Text p="md">Content</Text>
        </Panel>
      ))}
    </Page>
  ),
} satisfies Meta<PageInput>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Anchor, Table } from "@mantine/core";

const meta = {
  component: Table,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  render: (input) => (
    <Table {...input}>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Column</Table.Th>
          <Table.Th>Column</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        <Table.Tr mod={{ selected: true }}>
          <Table.Td>
            <Anchor fw="bold" inherit={true}>
              Selected row
            </Anchor>
          </Table.Td>
          <Table.Td>Sample text</Table.Td>
        </Table.Tr>
        <Table.Tr>
          <Table.Td>
            <Anchor fw="bold" inherit={true}>
              Row
            </Anchor>
          </Table.Td>
          <Table.Td>Sample text</Table.Td>
        </Table.Tr>
      </Table.Tbody>
    </Table>
  ),
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof Table>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

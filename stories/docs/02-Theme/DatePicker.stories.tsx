import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { DatePicker } from "@mantine/dates";
import dayjs from "dayjs";

const meta = {
  args: {
    defaultValue: [
      dayjs().format("YYYY-MM-DD"),
      dayjs().add(4, "day").format("YYYY-MM-DD"),
    ],
    type: "range",
  },
  component: DatePicker,
  parameters: {
    docs: {
      canvas: {
        sourceState: "none",
        withToolbar: true,
      },
    },
  },
  tags: ["!autodocs", "!dev", "!test"],
} satisfies Meta<typeof DatePicker<"range">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

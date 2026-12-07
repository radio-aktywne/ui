import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { Text } from "@mantine/core";
import dayjs from "dayjs";

import { Calendar, Panel } from "../../src";

const meta = {
  component: Calendar,
  parameters: {
    controls: {
      include: [],
    },
    preview: {
      layout: false,
    },
  },
  render: (input) => {
    const now = dayjs();
    const hour = now.startOf("hour");

    return (
      <Panel h="100%" title="Calendar">
        <Calendar {...input} current={now} now={now} p="md">
          <Calendar.Item
            active={true}
            color="ra-red"
            current={now}
            end={hour.add(2, "hour")}
            start={hour.subtract(1, "hour")}
          >
            <Text fw="bold" lineClamp={2} size="sm">
              Happening now
            </Text>
          </Calendar.Item>
          <Calendar.Item
            color="ra-blue"
            current={now}
            end={hour.add(1, "day").add(1, "hour")}
            start={hour.add(1, "day").subtract(1, "hour")}
          >
            <Text fw="bold" lineClamp={2} size="sm">
              Filled
            </Text>
          </Calendar.Item>
          <Calendar.Item
            color="ra-blue"
            current={now}
            end={hour.subtract(1, "day").add(4, "hour")}
            start={hour.subtract(1, "day").add(2, "hour")}
            variant="outline"
          >
            <Text fw="bold" lineClamp={2} size="sm">
              Outlined
            </Text>
          </Calendar.Item>
        </Calendar>
      </Panel>
    );
  },
} satisfies Meta<typeof Calendar<"div">>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

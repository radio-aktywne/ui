import type { Meta, StoryObj } from "storybook-react-rsbuild";

import { MdApps, MdLogout, MdManageAccounts } from "react-icons/md";

import { PageLayout, UserMenu } from "../../src";

const meta = {
  args: {
    items: [
      {
        icon: MdApps,
        label: "Apps",
        url: "https://example.com/apps",
      },
      {
        icon: MdManageAccounts,
        label: "Account",
        url: "https://example.com/account",
      },
      {
        color: "ra-red",
        icon: MdLogout,
        label: "Logout",
        url: "https://example.com/logout",
      },
    ],
    user: {
      name: "John Doe",
    },
  },
  argTypes: {
    color: {
      control: "radio",
    },
    padding: {
      control: "radio",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
    shadow: {
      control: "radio",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
    size: {
      control: "radio",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
  },
  component: UserMenu,
  parameters: {
    controls: {
      include: ["color", "padding", "shadow", "size"],
    },
    preview: {
      layout: false,
    },
  },
  render: (input) => (
    <PageLayout>
      <UserMenu {...input} />
    </PageLayout>
  ),
} satisfies Meta<typeof UserMenu>;

type Story = StoryObj<typeof meta>;

export default meta;

export const Default = {} satisfies Story;

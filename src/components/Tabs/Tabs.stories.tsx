import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Tabs } from "./Tabs";

const FIGMA_URL =
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=234-3963";

const defaultItems = [
  { id: "stays", label: "Stays", content: "Search for places to stay — entire homes, private rooms, or unique stays." },
  { id: "experiences", label: "Experiences", content: "Find activities hosted by local experts." },
  { id: "online", label: "Online", content: "Join online experiences led by unique hosts." },
];

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Tabs let users switch between content panels. Airbnb UI Kit design with underline and pill variants.",
      },
    },
  },
  args: {
    items: defaultItems,
    variant: "line",
    size: "md",
    orientation: "horizontal",
    onTabChange: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["line", "pill"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {
  args: { variant: "line" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tabs")).toBeInTheDocument();
  },
};

export const Pill: Story = {
  args: { variant: "pill" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tabs")).toBeInTheDocument();
  },
};

export const Small: Story = {
  args: { size: "sm" },
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
  parameters: { layout: "padded" },
};

export const WithDisabled: Story = {
  args: {
    items: [
      { id: "tab1", label: "Active", content: "This tab is active." },
      { id: "tab2", label: "Disabled", content: "This tab is disabled.", disabled: true },
      { id: "tab3", label: "Another", content: "Another tab." },
    ],
  },
};

export const KeyboardNavigation: Story = {
  args: {
    items: [
      { id: "a", label: "First", content: "Press arrow keys to navigate between tabs." },
      { id: "b", label: "Second", content: "Home/End keys jump to first/last tab." },
      { id: "c", label: "Third", content: "Tab key moves focus out of the tab list." },
    ],
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole("tab");
    const secondTab = tabs[1];
    if (secondTab) {
      await userEvent.click(secondTab);
      await expect(args.onTabChange).toHaveBeenCalledWith("b");
    }
  },
};

/** Both variants for comparison with Figma */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
      <div>
        <h4 style={{ marginBottom: 12 }}>Underline Tabs (line)</h4>
        <Tabs variant="line" items={defaultItems} />
      </div>
      <div>
        <h4 style={{ marginBottom: 12 }}>Pill Tabs</h4>
        <Tabs variant="pill" items={defaultItems} />
      </div>
    </div>
  ),
};

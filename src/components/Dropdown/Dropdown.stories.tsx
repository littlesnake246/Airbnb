import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Dropdown } from "./Dropdown";

const FIGMA_URL =
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=233-1944";

const defaultItems = [
  { value: "entire-home", label: "Entire home" },
  { value: "private-room", label: "Private room" },
  { value: "shared-room", label: "Shared room" },
  { value: "unique", label: "Unique stays" },
];

const meta = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      story: { inline: false, iframeHeight: 400 },
      description: {
        component:
          "A dropdown displays a list of options as a menu when clicked. Airbnb UI Kit design with combobox pattern.",
      },
    },
  },
  args: {
    label: "Property type",
    items: defaultItems,
    placeholder: "Select a type",
    type: "default",
    size: "md",
    disabled: false,
    invalid: false,
    onValueChange: fn(),
  },
  argTypes: {
    type: { control: "inline-radio", options: ["default", "inline"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    invalid: { control: "boolean" },
    label: { control: "text" },
    placeholder: { control: "text" },
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dropdown")).toBeInTheDocument();
  },
};

export const WithSelection: Story = {
  args: { defaultValue: "entire-home" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const dropdown = canvas.getByTestId("ds-dropdown");
    await expect(dropdown).toBeInTheDocument();
    const trigger = canvas.getByRole("combobox");
    await userEvent.click(trigger);
    const options = canvas.getAllByRole("option");
    await expect(options.length).toBeGreaterThan(0);
  },
};

export const Small: Story = {
  args: { size: "sm" },
};

export const Large: Story = {
  args: { size: "lg" },
};

export const Inline: Story = {
  args: { type: "inline" },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-dropdown")).toBeInTheDocument();
  },
};

export const Invalid: Story = {
  args: { invalid: true, helperText: "Please select a property type" },
};

export const WithHelperText: Story = {
  args: { helperText: "Choose the type of accommodation" },
};

/** Interactive example with state */
export const Interactive: Story = {
  render: () => {
    const items = [
      { value: "1", label: "1 guest" },
      { value: "2", label: "2 guests" },
      { value: "3", label: "3 guests" },
      { value: "4", label: "4 guests" },
      { value: "5+", label: "5+ guests" },
    ];

    return (
      <Dropdown
        label="Guests"
        items={items}
        placeholder="Add guests"
        defaultValue="2"
      />
    );
  },
};

/** All variants for comparison with Figma */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <div>
        <h4 style={{ marginBottom: 12 }}>Default type</h4>
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          <Dropdown label="Small" items={defaultItems} size="sm" />
          <Dropdown label="Medium" items={defaultItems} size="md" />
          <Dropdown label="Large" items={defaultItems} size="lg" />
        </div>
      </div>
      <div>
        <h4 style={{ marginBottom: 12 }}>States</h4>
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          <Dropdown label="Disabled" items={defaultItems} disabled />
          <Dropdown
            label="Invalid"
            items={defaultItems}
            invalid
            helperText="Required field"
          />
          <Dropdown
            label="With value"
            items={defaultItems}
            defaultValue="entire-home"
          />
        </div>
      </div>
      <div>
        <h4 style={{ marginBottom: 12 }}>Inline type</h4>
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          <Dropdown type="inline" items={defaultItems} label="Inline dropdown" />
        </div>
      </div>
    </div>
  ),
};

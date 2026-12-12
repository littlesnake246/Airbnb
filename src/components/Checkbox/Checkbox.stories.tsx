import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Checkbox } from "./Checkbox";

const FIGMA_URL =
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=232-2608";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A checkbox allows the user to select or deselect options. Airbnb UI Kit design with custom visual.",
      },
    },
  },
  args: {
    label: "Option label",
    indeterminate: false,
    invalid: false,
    size: "default",
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    indeterminate: { control: "boolean" },
    invalid: { control: "boolean" },
    size: { control: "inline-radio", options: ["default", "large"] },
    disabled: { control: "boolean" },
    label: { control: "text" },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByTestId("ds-checkbox");
    await expect(checkbox).toBeInTheDocument();
    await userEvent.click(checkbox);
    await expect(args.onChange).toHaveBeenCalled();
  },
};

export const Checked: Story = {
  args: { defaultChecked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-checkbox")).toBeInTheDocument();
  },
};

export const Large: Story = {
  args: { size: "large" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-checkbox")).toBeInTheDocument();
  },
};

export const LargeChecked: Story = {
  args: { size: "large", defaultChecked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-checkbox")).toBeInTheDocument();
  },
};

export const Indeterminate: Story = {
  args: { indeterminate: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-checkbox")).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-checkbox")).toBeInTheDocument();
  },
};

export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-checkbox")).toBeInTheDocument();
  },
};

export const Invalid: Story = {
  args: { invalid: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-checkbox")).toBeInTheDocument();
  },
};

export const NoLabel: Story = {
  args: { label: undefined, "aria-label": "Select option" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-checkbox")).toBeInTheDocument();
  },
};

/** All states for comparison with Figma */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h4 style={{ marginBottom: 8 }}>Default (24px)</h4>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <Checkbox label="Unchecked" />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Indeterminate" indeterminate />
          <Checkbox label="Disabled" disabled />
          <Checkbox label="Disabled checked" disabled defaultChecked />
        </div>
      </div>
      <div>
        <h4 style={{ marginBottom: 8 }}>Large (32px)</h4>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <Checkbox label="Unchecked" size="large" />
          <Checkbox label="Checked" size="large" defaultChecked />
          <Checkbox label="Indeterminate" size="large" indeterminate />
          <Checkbox label="Disabled" size="large" disabled />
          <Checkbox label="Disabled checked" size="large" disabled defaultChecked />
        </div>
      </div>
      <div>
        <h4 style={{ marginBottom: 8 }}>Invalid</h4>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <Checkbox label="Invalid" invalid />
          <Checkbox label="Invalid checked" invalid defaultChecked />
        </div>
      </div>
    </div>
  ),
};

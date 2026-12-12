import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { TextInput } from "./TextInput";

const FIGMA_URL =
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=234-1624";

const SearchIcon = (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="9" cy="9" r="6" />
    <path d="M13.5 13.5L17 17" strokeLinecap="round" />
  </svg>
);

const meta = {
  title: "Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A text input for single-line text entry. Airbnb UI Kit design with label, helper text, icon, and error states.",
      },
    },
  },
  args: {
    label: "Email",
    placeholder: "Enter your email",
    helperText: "We'll never share your email",
    size: "md",
    invalid: false,
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    helperText: { control: "text" },
    invalid: { control: "boolean" },
    disabled: { control: "boolean" },
    label: { control: "text" },
    placeholder: { control: "text" },
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
  },
};

export const Small: Story = {
  args: { size: "sm" },
};

export const Large: Story = {
  args: { size: "lg" },
};

export const WithIcon: Story = {
  args: {
    label: "Search",
    placeholder: "Search listings...",
    helperText: undefined,
    icon: SearchIcon,
  },
};

export const Invalid: Story = {
  args: {
    invalid: true,
    helperText: "Please enter a valid email address",
    defaultValue: "invalid-email",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: "disabled value",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
  },
};

export const NoLabel: Story = {
  args: {
    label: undefined,
    placeholder: "Input without label",
    "aria-label": "Input without label",
  },
};

export const NoHelper: Story = {
  args: {
    helperText: undefined,
  },
};

/** Interactive form example */
export const FormExample: Story = {
  render: () => (
    <form
      style={{ display: "flex", flexDirection: "column", gap: 24, width: 400 }}
      onSubmit={(e) => {
        e.preventDefault();
        alert("Form submitted!");
      }}
    >
      <TextInput
        label="Full name"
        placeholder="John Doe"
        helperText="Enter your legal name"
      />
      <TextInput
        label="Email"
        type="email"
        placeholder="john@example.com"
        icon={
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="5" width="14" height="10" rx="2" />
            <path d="M3 7l7 4 7-4" />
          </svg>
        }
      />
      <TextInput
        label="Password"
        type="password"
        placeholder="Enter password"
        helperText="Minimum 8 characters"
      />
      <button
        type="submit"
        style={{
          padding: "12px 24px",
          background: "#222",
          color: "white",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
          fontSize: 16,
        }}
      >
        Submit
      </button>
    </form>
  ),
};

/** All variants for comparison with Figma */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <div>
        <h4 style={{ marginBottom: 12 }}>Sizes</h4>
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          <div style={{ width: 280 }}>
            <TextInput label="Small" size="sm" placeholder="Small input" />
          </div>
          <div style={{ width: 280 }}>
            <TextInput label="Medium" size="md" placeholder="Medium input" />
          </div>
          <div style={{ width: 280 }}>
            <TextInput label="Large" size="lg" placeholder="Large input" />
          </div>
        </div>
      </div>
      <div>
        <h4 style={{ marginBottom: 12 }}>States</h4>
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          <div style={{ width: 280 }}>
            <TextInput label="Default" placeholder="Default state" />
          </div>
          <div style={{ width: 280 }}>
            <TextInput label="Disabled" disabled placeholder="Disabled" />
          </div>
          <div style={{ width: 280 }}>
            <TextInput
              label="Invalid"
              invalid
              helperText="Error message"
              defaultValue="Invalid value"
            />
          </div>
        </div>
      </div>
      <div>
        <h4 style={{ marginBottom: 12 }}>With icon</h4>
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
          <div style={{ width: 280 }}>
            <TextInput
              label="Search"
              icon={SearchIcon}
              placeholder="Search..."
            />
          </div>
          <div style={{ width: 280 }}>
            <TextInput
              label="Search with helper"
              icon={SearchIcon}
              placeholder="Search..."
              helperText="Type to filter results"
            />
          </div>
        </div>
      </div>
    </div>
  ),
};

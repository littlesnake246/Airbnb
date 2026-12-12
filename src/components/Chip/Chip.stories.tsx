import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chip } from "./Chip";

const FIGMA_URL =
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=234-2569";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A chip represents a small piece of information or filter. Airbnb UI Kit design with selected/unselected states.",
      },
    },
  },
  args: {
    children: "Chip",
    selected: false,
    size: "default",
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    selected: { control: "boolean" },
    size: { control: "inline-radio", options: ["default", "compact"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-chip"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Selected: Story = {
  args: { selected: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-chip")).toHaveAttribute("aria-pressed", "true");
  },
};

export const Compact: Story = {
  args: { size: "compact" },
};

export const CompactSelected: Story = {
  args: { size: "compact", selected: true },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    await userEvent.click(chip);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const WithIcon: Story = {
  args: {
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="8" cy="8" r="6" />
        <path d="M8 5v6M5 8h6" />
      </svg>
    ),
    children: "With Icon",
  },
};

/** Interactive filter group example */
export const FilterGroup: Story = {
  render: () => {
    const [selected, setSelected] = useState<Set<string>>(new Set(["Pool"]));
    const filters = ["Pool", "Kitchen", "WiFi", "Parking", "Gym"];

    const toggle = (filter: string) => {
      setSelected((prev) => {
        const next = new Set(prev);
        if (next.has(filter)) {
          next.delete(filter);
        } else {
          next.add(filter);
        }
        return next;
      });
    };

    return (
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {filters.map((filter) => (
          <Chip
            key={filter}
            selected={selected.has(filter)}
            onClick={() => toggle(filter)}
          >
            {filter}
          </Chip>
        ))}
      </div>
    );
  },
};

/** All variants for comparison with Figma */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h4 style={{ marginBottom: 8 }}>Default size</h4>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Chip>Unselected</Chip>
          <Chip selected>Selected</Chip>
          <Chip disabled>Disabled</Chip>
          <Chip selected disabled>
            Selected disabled
          </Chip>
        </div>
      </div>
      <div>
        <h4 style={{ marginBottom: 8 }}>Compact size (Map Chips)</h4>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Chip size="compact">Unselected</Chip>
          <Chip size="compact" selected>
            Selected
          </Chip>
          <Chip size="compact" disabled>
            Disabled
          </Chip>
          <Chip size="compact" selected disabled>
            Selected disabled
          </Chip>
        </div>
      </div>
    </div>
  ),
};

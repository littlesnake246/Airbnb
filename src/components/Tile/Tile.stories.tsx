import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Tile } from "./Tile";

const FIGMA_URL =
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=235-2115";

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10" />
  </svg>
);

const ApartmentIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="4" y="2" width="16" height="20" rx="1" />
    <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
  </svg>
);

const CabinIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2L2 12h3v8h14v-8h3L12 2z" />
    <path d="M10 22v-4h4v4" />
  </svg>
);

const meta = {
  title: "Components/Tile",
  component: Tile,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A tile represents a single item in a grid. Airbnb UI Kit design with clickable, selectable, and expandable variants.",
      },
    },
  },
  args: {
    variant: "base",
    disabled: false,
    children: "Tile content",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["base", "clickable", "selectable", "expandable"] },
    disabled: { control: "boolean" },
    selected: { control: "boolean" },
  },
} satisfies Meta<typeof Tile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    children: (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <HomeIcon />
        <span style={{ fontWeight: 500 }}>Homes</span>
      </div>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tile")).toBeInTheDocument();
  },
};

export const Clickable: Story = {
  args: {
    variant: "clickable",
    onClick: fn(),
    children: (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <ApartmentIcon />
        <span style={{ fontWeight: 500 }}>Apartments</span>
      </div>
    ),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-tile"));
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const Selectable: Story = {
  args: {
    variant: "selectable",
    onSelectedChange: fn(),
    children: (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <CabinIcon />
        <span style={{ fontWeight: 500 }}>Cabins</span>
      </div>
    ),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-tile"));
    await expect(args.onSelectedChange).toHaveBeenCalledWith(true);
  },
};

export const Expandable: Story = {
  args: {
    variant: "expandable",
    children: "More filters",
    details: <p>Additional filter options would go here.</p>,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <HomeIcon />
        <span>Disabled</span>
      </div>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-tile")).toBeInTheDocument();
  },
};

export const Selected: Story = {
  args: {
    variant: "selectable",
    defaultSelected: true,
    children: (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <HomeIcon />
        <span style={{ fontWeight: 500 }}>Selected</span>
      </div>
    ),
  },
};

/** Property type selection grid (like Airbnb) */
export const PropertyTypeGrid: Story = {
  render: () => {
    const [selected, setSelected] = useState<string | null>("homes");

    const types = [
      { id: "homes", icon: <HomeIcon />, label: "Homes" },
      { id: "apartments", icon: <ApartmentIcon />, label: "Apartments" },
      { id: "cabins", icon: <CabinIcon />, label: "Cabins" },
    ];

    return (
      <div style={{ display: "flex", gap: 16 }}>
        {types.map((type) => (
          <Tile
            key={type.id}
            variant="selectable"
            selected={selected === type.id}
            onSelectedChange={() => setSelected(type.id)}
            style={{ width: 140, textAlign: "center" }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              {type.icon}
              <span style={{ fontWeight: 500, fontSize: 14 }}>{type.label}</span>
            </div>
          </Tile>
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
        <h4 style={{ marginBottom: 12 }}>Base</h4>
        <Tile variant="base" style={{ width: 140, textAlign: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <HomeIcon />
            <span style={{ fontWeight: 500 }}>Base</span>
          </div>
        </Tile>
      </div>
      <div>
        <h4 style={{ marginBottom: 12 }}>Clickable</h4>
        <Tile variant="clickable" style={{ width: 140, textAlign: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <ApartmentIcon />
            <span style={{ fontWeight: 500 }}>Clickable</span>
          </div>
        </Tile>
      </div>
      <div>
        <h4 style={{ marginBottom: 12 }}>Selectable</h4>
        <div style={{ display: "flex", gap: 16 }}>
          <Tile variant="selectable" style={{ width: 140, textAlign: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <HomeIcon />
              <span style={{ fontWeight: 500 }}>Unselected</span>
            </div>
          </Tile>
          <Tile variant="selectable" defaultSelected style={{ width: 140, textAlign: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <HomeIcon />
              <span style={{ fontWeight: 500 }}>Selected</span>
            </div>
          </Tile>
        </div>
      </div>
      <div>
        <h4 style={{ marginBottom: 12 }}>Disabled</h4>
        <Tile variant="clickable" disabled style={{ width: 140, textAlign: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <HomeIcon />
            <span>Disabled</span>
          </div>
        </Tile>
      </div>
    </div>
  ),
};

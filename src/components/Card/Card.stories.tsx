import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Card } from "./Card";
import airbnbLogo from "../../../my-assets/images/airbnb-logo.png";
import startYourTrip from "../../../my-assets/images/start-your-trip-with-airbnb.png";

const FIGMA_URL =
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=238-2547";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A card displays property listings or reservation details. Airbnb UI Kit design with Default and Reservation variants.",
      },
    },
  },
  args: {
    onClick: fn(),
    onReserveClick: fn(),
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultCard: Story = {
  args: {
    variant: "default",
    imageSrc: startYourTrip,
    imageAlt: "Start your trip with Airbnb",
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-card"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const DefaultCardWithLogo: Story = {
  args: {
    variant: "default",
    imageSrc: airbnbLogo,
    imageAlt: "Airbnb logo",
  },
};

export const ReservationCard: Story = {
  args: {
    variant: "reservation",
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const reserveButton = canvas.getByRole("button", { name: /^reserve$/i });
    await userEvent.click(reserveButton);
    await expect(args.onReserveClick).toHaveBeenCalledTimes(1);
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start" }}>
      <div>
        <Card variant="default" imageSrc={startYourTrip} imageAlt="Start your trip with Airbnb" />
      </div>
      <div>
        <Card variant="default" imageSrc={airbnbLogo} imageAlt="Airbnb logo" />
      </div>
      <div>
        <Card variant="reservation" />
      </div>
    </div>
  ),
};

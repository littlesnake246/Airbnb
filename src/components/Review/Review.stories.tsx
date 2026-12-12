import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Review } from "./Review";

const FIGMA_URL =
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=235-2442";

const Avatar = ({ name }: { name: string }) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#FF385C",
      color: "white",
      fontWeight: 600,
      fontSize: 18,
    }}
  >
    {name[0]}
  </div>
);

const meta = {
  title: "Components/Review",
  component: Review,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A review displays an evaluation of a product, service, or experience, including rating and comments. Airbnb UI Kit design.",
      },
    },
  },
  args: {
    name: "Sarah",
    date: "March 2024",
    rating: 5,
    title: "Amazing stay!",
    children:
      "The apartment was exactly as described. Clean, comfortable, and in a great location. Would definitely stay again!",
  },
  argTypes: {
    name: { control: "text" },
    date: { control: "text" },
    rating: { control: { type: "range", min: 1, max: 5, step: 1 } },
    title: { control: "text" },
    compact: { control: "boolean" },
  },
} satisfies Meta<typeof Review>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    avatar: <Avatar name="Sarah" />,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-review")).toBeInTheDocument();
  },
};

export const WithoutAvatar: Story = {
  args: {},
};

export const WithoutRating: Story = {
  args: {
    avatar: <Avatar name="John" />,
    rating: undefined,
  },
};

export const WithoutTitle: Story = {
  args: {
    avatar: <Avatar name="Emma" />,
    title: undefined,
  },
};

export const Compact: Story = {
  args: {
    avatar: <Avatar name="Mike" />,
    compact: true,
    children: "Great experience overall!",
  },
};

export const LowRating: Story = {
  args: {
    avatar: <Avatar name="Alex" />,
    name: "Alex",
    date: "January 2024",
    rating: 2,
    title: "Could be better",
    children:
      "The place was okay but had some issues. The heating wasn't working properly and it was quite noisy at night.",
  },
};

/** Multiple reviews in a list */
export const ReviewList: Story = {
  render: () => (
    <div style={{ maxWidth: 500 }}>
      <Review
        name="Sarah"
        date="March 2024"
        rating={5}
        avatar={<Avatar name="Sarah" />}
      >
        Amazing stay! The apartment was clean and in a great location.
      </Review>
      <Review
        name="John"
        date="February 2024"
        rating={4}
        avatar={<Avatar name="John" />}
      >
        Really enjoyed our stay. The host was very responsive and helpful.
      </Review>
      <Review
        name="Emma"
        date="January 2024"
        rating={5}
        avatar={<Avatar name="Emma" />}
      >
        Perfect for our family vacation. Kids loved the pool!
      </Review>
      <Review
        name="Mike"
        date="December 2023"
        rating={3}
        avatar={<Avatar name="Mike" />}
      >
        Decent place but a bit far from the city center.
      </Review>
    </div>
  ),
};

/** All variants for comparison with Figma */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <div style={{ maxWidth: 500 }}>
        <h4 style={{ marginBottom: 16 }}>Full review</h4>
        <Review
          name="Sarah"
          date="March 2024"
          rating={5}
          title="Amazing stay!"
          avatar={<Avatar name="Sarah" />}
        >
          The apartment was exactly as described. Clean, comfortable, and in a
          great location. Would definitely stay again!
        </Review>
      </div>
      <div style={{ maxWidth: 400 }}>
        <h4 style={{ marginBottom: 16 }}>Compact</h4>
        <Review
          name="John"
          date="Feb 2024"
          rating={4}
          compact
          avatar={<Avatar name="John" />}
        >
          Great place, highly recommend!
        </Review>
      </div>
      <div style={{ maxWidth: 500 }}>
        <h4 style={{ marginBottom: 16 }}>Without rating</h4>
        <Review
          name="Emma"
          date="Jan 2024"
          avatar={<Avatar name="Emma" />}
        >
          Loved the location and the host was very helpful with recommendations.
        </Review>
      </div>
    </div>
  ),
};

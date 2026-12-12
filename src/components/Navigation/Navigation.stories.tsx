import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Navigation, NavLink, NavAction, NavIconButton } from "./Navigation";
import iconHomes from "../../../my-assets/images/icon-homes.png";
import iconExperiences from "../../../my-assets/images/icon-experiences.png";
import iconServices from "../../../my-assets/images/icon-services.png";
import iconHotels from "../../../my-assets/images/icon-hotels.png";

const FIGMA_URL =
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=234-2096";

const MenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" />
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const AirbnbLogo = () => (
  <svg viewBox="0 0 32 32" fill="#FF385C">
    <path d="M16 1c-2.8 0-5 2.2-5 5 0 4.5 5 11 5 11s5-6.5 5-11c0-2.8-2.2-5-5-5zm0 7.5c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5z" />
  </svg>
);

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A navigation bar for moving between pages. Airbnb UI Kit design with logo, links, and actions.",
      },
    },
  },
  args: {
    size: "default",
    sticky: false,
  },
  argTypes: {
    size: { control: "inline-radio", options: ["default", "medium", "compact"] },
    sticky: { control: "boolean" },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    logo: (
      <a href="/" style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <AirbnbLogo />
        <span style={{ fontWeight: 600 }}>airbnb</span>
      </a>
    ),
    children: (
      <>
        <NavLink href="/stays" active>Stays</NavLink>
        <NavLink href="/experiences">Experiences</NavLink>
        <NavLink href="/online">Online Experiences</NavLink>
      </>
    ),
    actions: (
      <>
        <NavIconButton aria-label="Search">
          <SearchIcon />
        </NavIconButton>
        <NavIconButton aria-label="User menu">
          <UserIcon />
        </NavIconButton>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-navigation")).toBeInTheDocument();
  },
};

export const WithActionButton: Story = {
  args: {
    logo: <a href="/"><strong>Brand</strong></a>,
    children: (
      <>
        <NavLink href="/products" active>Products</NavLink>
        <NavLink href="/solutions">Solutions</NavLink>
        <NavLink href="/pricing">Pricing</NavLink>
        <NavLink href="/docs">Docs</NavLink>
      </>
    ),
    actions: (
      <>
        <NavAction>Sign in</NavAction>
        <NavAction style={{ background: "#222", color: "white" }}>Sign up</NavAction>
      </>
    ),
  },
};

export const Medium: Story = {
  args: {
    size: "medium",
    logo: <a href="/"><strong>Brand</strong></a>,
    children: (
      <>
        <NavLink href="/home" active>Home</NavLink>
        <NavLink href="/about">About</NavLink>
        <NavLink href="/contact">Contact</NavLink>
      </>
    ),
    actions: (
      <NavIconButton aria-label="Menu">
        <MenuIcon />
      </NavIconButton>
    ),
  },
};

export const Compact: Story = {
  args: {
    size: "compact",
    logo: <a href="/"><strong>Brand</strong></a>,
    children: (
      <>
        <NavLink href="/dashboard" active>Dashboard</NavLink>
        <NavLink href="/settings">Settings</NavLink>
      </>
    ),
    actions: (
      <NavIconButton aria-label="User">
        <UserIcon />
      </NavIconButton>
    ),
  },
};

export const Sticky: Story = {
  args: {
    sticky: true,
    logo: <a href="/"><strong>Sticky Nav</strong></a>,
    children: (
      <>
        <NavLink href="/page1" active>Page 1</NavLink>
        <NavLink href="/page2">Page 2</NavLink>
        <NavLink href="/page3">Page 3</NavLink>
      </>
    ),
    actions: (
      <NavAction>Action</NavAction>
    ),
  },
  decorators: [
    (Story) => (
      <div style={{ height: 200, overflow: "auto" }}>
        <Story />
        <div style={{ height: 400, padding: 24, background: "#f7f7f7" }}>
          <p>Scroll to see sticky navigation in action...</p>
        </div>
      </div>
    ),
  ],
};

export const WithCategoryIcons: Story = {
  args: {
    logo: (
      <a href="/" style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <AirbnbLogo />
        <span style={{ fontWeight: 600 }}>airbnb</span>
      </a>
    ),
    children: (
      <>
        <NavLink href="/homes" active>
          <img src={iconHomes} alt="" style={{ width: 24, height: 24, marginRight: 8 }} />
          Homes
        </NavLink>
        <NavLink href="/experiences">
          <img src={iconExperiences} alt="" style={{ width: 24, height: 24, marginRight: 8 }} />
          Experiences
        </NavLink>
        <NavLink href="/services">
          <img src={iconServices} alt="" style={{ width: 24, height: 24, marginRight: 8 }} />
          Services
        </NavLink>
        <NavLink href="/hotels">
          <img src={iconHotels} alt="" style={{ width: 24, height: 24, marginRight: 8 }} />
          Hotels
        </NavLink>
      </>
    ),
    actions: (
      <>
        <NavIconButton aria-label="Search">
          <SearchIcon />
        </NavIconButton>
        <NavIconButton aria-label="User menu">
          <UserIcon />
        </NavIconButton>
      </>
    ),
  },
};

/** All sizes for comparison with Figma */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const links = (
      <>
        <NavLink href="#" active>Home</NavLink>
        <NavLink href="#">About</NavLink>
        <NavLink href="#">Contact</NavLink>
      </>
    );
    const actions = (
      <NavIconButton aria-label="Menu">
        <MenuIcon />
      </NavIconButton>
    );

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        <div>
          <h4 style={{ marginBottom: 8, padding: "0 24px" }}>Default (80px)</h4>
          <Navigation logo={<a href="/"><strong>Brand</strong></a>} size="default">
            {links}
          </Navigation>
        </div>
        <div>
          <h4 style={{ marginBottom: 8, padding: "0 24px" }}>Medium (64px)</h4>
          <Navigation logo={<a href="/"><strong>Brand</strong></a>} size="medium">
            {links}
          </Navigation>
        </div>
        <div>
          <h4 style={{ marginBottom: 8, padding: "0 24px" }}>Compact (48px)</h4>
          <Navigation logo={<a href="/"><strong>Brand</strong></a>} size="compact">
            {links}
          </Navigation>
        </div>
      </div>
    );
  },
};

import figma from "@figma/code-connect";
import { Navigation, NavLink, NavAction } from "./Navigation";

figma.connect(
  Navigation,
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=234-2096",
  {
    props: {
      size: figma.enum("Size", {
        Default: "default",
        Medium: "medium",
        Compact: "compact",
      }),
      sticky: figma.boolean("Sticky"),
    },
    example: ({ size, sticky }) => (
      <Navigation
        size={size}
        sticky={sticky}
        logo={<a href="/">Logo</a>}
        actions={<NavAction>Action</NavAction>}
      >
        <NavLink href="#" active>Home</NavLink>
        <NavLink href="#">About</NavLink>
        <NavLink href="#">Contact</NavLink>
      </Navigation>
    ),
  },
);

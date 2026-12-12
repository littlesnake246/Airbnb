import figma from "@figma/code-connect";
import { Tabs } from "./Tabs";

figma.connect(
  Tabs,
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=234-3963",
  {
    props: {
      variant: figma.enum("Variant", {
        Line: "line",
        Pill: "pill",
      }),
      size: figma.enum("Size", {
        Small: "sm",
        Medium: "md",
      }),
      orientation: figma.enum("Orientation", {
        Horizontal: "horizontal",
        Vertical: "vertical",
      }),
    },
    example: ({ variant, size, orientation }) => (
      <Tabs
        variant={variant}
        size={size}
        orientation={orientation}
        items={[
          { id: "tab1", label: "Tab 1", content: "Content 1" },
          { id: "tab2", label: "Tab 2", content: "Content 2" },
          { id: "tab3", label: "Tab 3", content: "Content 3" },
        ]}
      />
    ),
  },
);

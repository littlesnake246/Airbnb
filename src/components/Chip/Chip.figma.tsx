import figma from "@figma/code-connect";
import { Chip } from "./Chip";

figma.connect(
  Chip,
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=234-2569",
  {
    props: {
      selected: figma.boolean("Selected"),
      size: figma.enum("Size", {
        Default: "default",
        Compact: "compact",
      }),
      disabled: figma.boolean("Disabled"),
      children: figma.string("Label"),
    },
    example: ({ selected, size, disabled, children }) => (
      <Chip selected={selected} size={size} disabled={disabled}>
        {children}
      </Chip>
    ),
  },
);

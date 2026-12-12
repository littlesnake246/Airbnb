import figma from "@figma/code-connect";
import { Tile } from "./Tile";

figma.connect(
  Tile,
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=235-2115",
  {
    props: {
      variant: figma.enum("Variant", {
        Base: "base",
        Clickable: "clickable",
        Selectable: "selectable",
        Expandable: "expandable",
      }),
      disabled: figma.boolean("Disabled"),
      selected: figma.boolean("Selected"),
    },
    example: ({ variant, disabled, selected }) => (
      <Tile variant={variant} disabled={disabled} selected={selected}>
        Tile content
      </Tile>
    ),
  },
);

import figma from "@figma/code-connect";
import { Checkbox } from "./Checkbox";

figma.connect(
  Checkbox,
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=232-2608",
  {
    props: {
      label: figma.string("Label"),
      size: figma.enum("Size", {
        Default: "default",
        Large: "large",
      }),
      indeterminate: figma.boolean("Indeterminate"),
      disabled: figma.boolean("Disabled"),
    },
    example: ({ label, size, indeterminate, disabled }) => (
      <Checkbox label={label} size={size} indeterminate={indeterminate} disabled={disabled} />
    ),
  },
);

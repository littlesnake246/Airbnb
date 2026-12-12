import figma from "@figma/code-connect";
import { Dropdown } from "./Dropdown";

figma.connect(
  Dropdown,
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=233-1944",
  {
    props: {
      label: figma.string("Label"),
      size: figma.enum("Size", {
        Small: "sm",
        Medium: "md",
        Large: "lg",
      }),
      type: figma.enum("Type", {
        Default: "default",
        Inline: "inline",
      }),
      disabled: figma.boolean("Disabled"),
    },
    example: ({ label, size, type, disabled }) => (
      <Dropdown
        label={label}
        size={size}
        type={type}
        disabled={disabled}
        items={[
          { value: "1", label: "Option 1" },
          { value: "2", label: "Option 2" },
          { value: "3", label: "Option 3" },
        ]}
      />
    ),
  },
);

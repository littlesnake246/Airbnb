/* @ds-generated — Code Connect for Figma */
import figma from "@figma/code-connect";
import { Button } from "./Button";

figma.connect(
  Button,
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=232-1522",
  {
    props: {
      variant: figma.enum("Type", {
        Primary: "primary",
        Secondary: "secondary",
        Tertiary: "tertiary",
        Link: "link",
      }),
      size: figma.enum("Size", {
        Default: "default",
        Small: "small",
        "Full-width": "fullWidth",
      }),
      loading: figma.boolean("Loading"),
      disabled: figma.boolean("Disabled"),
      children: figma.string("Label"),
    },
    example: ({ variant, size, loading, disabled, children }) => (
      <Button variant={variant} size={size} loading={loading} disabled={disabled}>
        {children}
      </Button>
    ),
  },
);

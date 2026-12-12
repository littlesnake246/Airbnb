/* @ds-generated — Code Connect for Figma */
import figma from "@figma/code-connect";
import { Card } from "./Card";

figma.connect(
  Card,
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=238-2547",
  {
    props: {
      variant: figma.enum("variant", {
        "Default Card": "default",
        "Reservation Card": "reservation",
      }),
    },
    example: ({ variant }) => <Card variant={variant} />,
  },
);

import figma from "@figma/code-connect";
import { Review } from "./Review";

figma.connect(
  Review,
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=235-2442",
  {
    props: {
      name: figma.string("Name"),
      date: figma.string("Date"),
      rating: figma.string("Rating"),
      title: figma.string("Title"),
      compact: figma.boolean("Compact"),
    },
    example: ({ name, date, rating, title, compact }) => (
      <Review name={name} date={date} rating={rating ? parseInt(rating, 10) : undefined} title={title} compact={compact}>
        Review text goes here
      </Review>
    ),
  },
);

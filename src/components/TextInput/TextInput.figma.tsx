import figma from "@figma/code-connect";
import { TextInput } from "./TextInput";

figma.connect(
  TextInput,
  "https://www.figma.com/design/suQn6vcaIGs3QPz8bHV54U/Airbnb-UI-Kit--Community-?node-id=234-1624",
  {
    props: {
      label: figma.string("Label"),
      placeholder: figma.string("Placeholder"),
      helperText: figma.string("Helper text"),
      size: figma.enum("Size", {
        Small: "sm",
        Medium: "md",
        Large: "lg",
      }),
      disabled: figma.boolean("Disabled"),
      invalid: figma.boolean("Invalid"),
    },
    example: ({ label, placeholder, helperText, size, disabled, invalid }) => (
      <TextInput
        label={label}
        placeholder={placeholder}
        helperText={helperText}
        size={size}
        disabled={disabled}
        invalid={invalid}
      />
    ),
  },
);

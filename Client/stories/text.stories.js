import Text from "../src/components/text";

export default {
  title: "Components/Text",
  component: Text,
  args: {
    children: "Avs4you — Ultimate multimedia editing family",
    fontSize: 18,
    color: "#333333",
    fontWeight: 500,
    textTransform: "none",
    lineHeight: "normal",
  },
  argTypes: {
    color: { control: "color" },
    fontWeight: { control: "select", options: [300, 400, 500, 600, 700, 800] },
    textTransform: { control: "select", options: ["none", "uppercase", "lowercase"] },
    display: { control: "select", options: ["block", "inline-block"] },
    as: { control: "select", options: ["span", "p", "h1", "h2"] },
  },
};

export const Base = { name: "base" };

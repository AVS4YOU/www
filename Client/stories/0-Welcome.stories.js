import React from "react";
import Text from "../src/components/text";

const link = (story, name) => <a href={`?path=/story/components-${story}--base`} target="_top">{name}</a>;

const Welcome = () => (
  <>
    <Text as="h1" fontSize={28} fontWeight={700}>Components of www.avs4you.com</Text>
    <br />
    <Text>The parts the pages are built of, shown one by one: {link("button", "Button")}, {link("menu-item", "Menu Item")}, {link("text", "Text")}.</Text>
    <Text>The panel below a story changes its properties, the globe in the toolbar its language.</Text>
  </>
);

export default { title: "Welcome", component: Welcome };

export const ToStorybook = { name: "to Storybook" };

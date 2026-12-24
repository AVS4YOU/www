import React from "react";
import Text from "../src/components/text";

const Welcome = () => (
  <>
    <Text as="h1" fontSize={28} fontWeight={700}>Components of www.avs4you.com</Text>
    <br />
    <Text>The parts the pages are built of, shown one by one and grouped in the list on the left.</Text>
    <Text>The panel below a story changes its properties. The globe in the toolbar changes the language, the next button the width of the screen.</Text>
    <Text>Nothing here reaches the forms API or the analytics: the forms get a made-up answer.</Text>
  </>
);

export default { title: "Welcome", component: Welcome };

export const ToStorybook = { name: "to Storybook" };

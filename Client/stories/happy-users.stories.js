import React from "react";
import HappyUsers from "../src/components/happy-users";
import { onPhone } from "../.storybook/states";

export default {
  title: "Product page/Happy users",
  component: HappyUsers,
  parameters: { layout: "fullscreen" },
};

// Every page places the stars with a class of its own
const onPage = (page, frame, starsClass, usersText) => ({
  render: (args, { t }) => (
    <div className={page}>
      <div className={frame}><div className="vel_narrow"><HappyUsers t={t} starsClass={starsClass} usersText={t(usersText)} /></div></div>
    </div>
  ),
});

export const MovVideoEditor = onPage("mov-video-editor", "vel_stars", "vel_stars", "Happy Users");

export const PowerfulVideoMaker = onPage("powerful-video-maker", "vel_stars_powerful", "vel_stars_video", "Happy Users.");

export const CuttingTools = onPage("powerful-video-maker", "vel_stars_tools", "vel_stars_tools", "Happy Users");

export const Phone = { ...MovVideoEditor, ...onPhone };

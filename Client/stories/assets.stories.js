import React from "react";
import { iconUsers, pictures } from "virtual:shared-pictures";
import * as icons from "../src/images/icons";
import styles from "./foundations.module.scss";

const short = file => file.replace(/^src\//, "");

const Picture = ({ name, users, copies = [], children }) => (
  <div>
    <div className={styles.picture}>{children}</div>
    <b>{name}</b>
    <div>Used in: {users.map(short).join(", ") || "nothing yet"}</div>
    {copies.length > 0 && <div><b>The same picture again:</b> {copies.map(short).join(", ")}</div>}
  </div>
);

const Files = ({ list }) => (
  <div className={styles.pictures}>
    {list.map(({ file, src, users, copies }) => <Picture key={file} name={short(file)} users={users} copies={copies}><img src={src} alt="" /></Picture>)}
  </div>
);

// Look here before you add a picture. The list is made by .storybook/site-data.mjs, which also has the rule: the
// pictures that two or more code files name (also as copies in several folders), if they are small or named after a
// program. A picture that only the texts of a locale name is not counted.
export default { title: "Assets/Icons and logos" };

export const IconFiles = { render: () => <Files list={pictures.filter(({ isProgram }) => !isProgram)} /> };

export const IconComponents = {
  render: () => (
    <div className={styles.pictures}>
      {Object.entries(icons).map(([name, Icon]) => <Picture key={name} name={`<${name} /> of images/icons`} users={iconUsers[name] || []}><Icon /></Picture>)}
    </div>
  ),
};

export const Programs = { render: () => <Files list={pictures.filter(({ isProgram }) => isProgram)} /> };

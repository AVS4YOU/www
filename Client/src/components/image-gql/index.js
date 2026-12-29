// A picture of src/images, found by its file name alone: the name may be a text of the locale, so that a
// language has a picture of its own. The list of names is made by scripts/build-pictures.js before the build.
import React from "react";
import pictures from "../../../generated/pictures";

// The picture always fills its frame ("cover"), and the frame has its proportions before it has loaded.
const ImageGQL = ({ imageName, className, style, alt }) => {
  const picture = pictures[imageName];
  if (!picture) {
    // During the build the name is reported, so that it can be corrected
    if (typeof window === "undefined") console.warn(`ImageGQL: no picture named "${imageName}"`);
    return null;
  }
  const [src, width, height] = picture;
  return (
    <div
      className={className}
      style={{ position: "relative", overflow: "hidden", ...style }}
    >
      <div aria-hidden="true" style={{ width: "100%", paddingBottom: (height / width) * 100 + "%" }}></div>
      <img
        // Before src: React sets the attributes in this order, and src starts the download
        loading="lazy"
        src={src}
        // A heading with markup in it is not a text
        alt={typeof alt === "string" ? alt : ""}
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
      />
    </div>
  );
};

export default ImageGQL;

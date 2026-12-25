// A picture of src/images, found by its file name alone and shown in a copy that fits the screen. The list of
// names and the smaller copies are made by scripts/build-pictures.js before the build.
import React from "react";
import pictures from "../../../generated/pictures";
import { MAX_WIDTH, copyWidths, copyPath } from "../../../lib/picture-sizes";

const describe = (name, [hash, width, height]) => {
  const address = size => "/_next/static/" + encodeURI(copyPath(name, hash, size));
  const widths = copyWidths(width);
  const shownWidth = Math.min(MAX_WIDTH, width);
  return {
    src: address(shownWidth),
    srcSet: widths.map(size => `${address(size)} ${size}w`).join(",\n"),
    sizes: `(max-width: ${shownWidth}px) 100vw, ${shownWidth}px`,
    // The proportions of the smallest copy, whose height is a whole number of pixels
    paddingBottom: (Math.round((widths[0] * height) / width) / widths[0]) * 100 + "%",
  };
};

const noscript = ({ src, srcSet, sizes }) =>
  `<picture><source srcset="${srcSet}" sizes="${sizes}" /><img loading="lazy" sizes="${sizes}" srcset="${srcSet}" src="${src}" alt="" ` +
  `style="position:absolute;top:0;left:0;opacity:1;width:100%;height:100%;object-fit:cover;object-position:center"/></picture>`;

// The server writes the frame and a <noscript> copy; the browser adds the picture and shows it with a
// 0.5 s fade-in once it has loaded. The picture always fills its frame ("cover").
const ImageGQL = ({ imageName, className, style }) => {
  const picture = React.useMemo(() => pictures[imageName] && describe(imageName, pictures[imageName]), [imageName]);
  const [inBrowser, setInBrowser] = React.useState(false);
  const [loaded, setLoaded] = React.useState(false);
  React.useEffect(() => setInBrowser(true), []);
  // a picture that is already in the browser cache has loaded before React could listen
  const whenReady = React.useCallback(img => { if (img && img.complete && img.naturalWidth > 0) setLoaded(true); }, []);
  if (!picture) {
    // During the build the name is reported, so that it can be corrected
    if (typeof window === "undefined") console.warn(`ImageGQL: no picture named "${imageName}"`);
    return null;
  }
  const { src, srcSet, sizes, paddingBottom } = picture;
  return (
    <div
      className={className}
      style={{ position: "relative", overflow: "hidden", ...style }}
    >
      <div aria-hidden="true" style={{ width: "100%", paddingBottom }}></div>
      {inBrowser && (
        <picture>
          <source srcSet={srcSet} sizes={sizes} />
          <img
            ref={whenReady}
            sizes={sizes}
            srcSet={srcSet}
            src={src}
            alt=""
            onLoad={() => setLoaded(true)}
            loading="lazy"
            style={{
              position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center",
              opacity: loaded ? 1 : 0, transition: "opacity 500ms",
            }}
          />
        </picture>
      )}
      <noscript dangerouslySetInnerHTML={{ __html: noscript(picture) }} />
    </div>
  );
};

export default ImageGQL;

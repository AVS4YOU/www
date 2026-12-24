// Stands in for src/components/image-gql (a Gatsby GraphQL query over every picture of src/images).
// Same props; the markup follows gatsby-image so that the styles of the page fit. A picture is found
// by its file name in the list that scripts/build-image-map.js writes. The pictures are the original
// files: no resized copies and no WebP here (a later step, see README.md).
import React from "react";
import images from "../generated/image-map";

const imgStyle = { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectPosition: "center center" };

// As gatsby-image does with a "fluid" picture without a blurred preview: the server writes the
// frame and a <noscript> copy; the browser adds the picture and shows it with a 0.5 s fade-in once
// it has loaded.
const ImageGQL = ({ imageName, className, style, onClick, objectFit = "cover" }) => {
  const [src, width, height] = images[imageName] || [];
  const [inBrowser, setInBrowser] = React.useState(false);
  const [loaded, setLoaded] = React.useState(false);
  React.useEffect(() => setInBrowser(true), []);
  // a picture that is already in the browser cache has loaded before React could listen
  const whenReady = React.useCallback(img => { if (img && img.complete && img.naturalWidth > 0) setLoaded(true); }, []);
  if (!src) {
    // Gatsby shows nothing either. During the build the name is reported, so that it can be corrected
    if (typeof window === "undefined") console.warn(`ImageGQL: no picture named "${imageName}"`);
    return null;
  }
  return (
    <div
      className={(className ? className + " " : "") + "gatsby-image-wrapper"}
      style={{ position: "relative", overflow: "hidden", ...style }}
      onClick={onClick}
    >
      <div aria-hidden="true" style={{ width: "100%", paddingBottom: (height / width) * 100 + "%" }}></div>
      {inBrowser ? (
        <picture>
          <img
            ref={whenReady}
            src={src}
            alt=""
            loading="lazy"
            onLoad={() => setLoaded(true)}
            style={{ ...imgStyle, objectFit, opacity: loaded ? 1 : 0, transition: "opacity 500ms ease 0s" }}
          />
        </picture>
      ) : (
        <noscript>
          <picture>
            <img src={src} alt="" loading="lazy" style={{ ...imgStyle, objectFit, opacity: 1 }} />
          </picture>
        </noscript>
      )}
    </div>
  );
};

export default ImageGQL;

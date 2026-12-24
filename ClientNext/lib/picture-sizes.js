// The copies of a picture that ImageGQL shows, and their addresses. The rules are those of the Gatsby
// query: fluid(maxWidth: 1920), that is a quarter, half, one and a half and twice that width, none wider
// than the source, and the source's own width. Used by scripts/build-pictures.js, which writes the files,
// and by shims/image-gql.js, which names them in the page.
const MAX_WIDTH = 1920;

const copyWidths = width =>
  [MAX_WIDTH / 4, MAX_WIDTH / 2, MAX_WIDTH, MAX_WIDTH * 1.5, MAX_WIDTH * 2].filter(size => size < width).concat(width);

// Inside _next/static. The site lowercases the path of a request, so the name must be lower case
const copyPath = (name, hash, width) => `pictures/${hash}/${width}/${name.toLowerCase()}`;

module.exports = { MAX_WIDTH, copyWidths, copyPath };

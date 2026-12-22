# AVS4YOU site (client)

The static marketing site www.avs4you.com, built with Gatsby 2 and React 16.
Every page in `src/pages` is generated once per locale: English at the root
(`/video-editor.aspx/`) and the other 11 locales under a prefix
(`/de/video-editor.aspx/`). See `gatsby-node.js`; the locale texts are in
`src/locales/<locale>/common.json`.

## Requirements

- **Node.js 14.21.3**, the version in [`.nvmrc`](.nvmrc). The `engines` field
  of `package.json` allows Node 12.x, 14.x and 16.x, and yarn refuses to
  install or run scripts on any other version. Node 18 and later cannot build
  the site: webpack 4 in Gatsby 2 fails with
  `error:0308010C:digital envelope routines::unsupported`.
- On Linux, zlib 1.2.9 or later (Debian 10, Ubuntu 18.04 or newer). The
  prebuilt `mozjpeg` binary needs it; on older systems `yarn install` tries
  to compile mozjpeg from source and fails unless `nasm` is installed.
- **Yarn 1** (classic, tested with 1.22.19). `yarn.lock` is the only lock file;
  do not use npm.
- Git. Nothing else needs to be installed globally (no global `gatsby-cli`).

Switch to the pinned version before installing, for example:

```sh
cd Client
nvm install && nvm use    # nvm reads .nvmrc
fnm install && fnm use    # so does fnm
```

With nvm-windows, which does not read `.nvmrc`, run
`nvm install 14.21.3` and `nvm use 14.21.3`. If that Node has no `yarn`,
install it for that version: `npm install -g yarn@1.22.19`.

## Install

```sh
cd Client
yarn install --frozen-lockfile
```

`--frozen-lockfile` installs exactly what `yarn.lock` records and fails instead
of changing it. A clean install takes about 2-3 minutes. The peer dependency
warnings it prints are known and harmless.

## Run the development server

```sh
yarn develop
```

The site is at http://localhost:8000/ (GraphiQL at
http://localhost:8000/___graphql). Pages rebuild when you save a file.

## Build

```sh
yarn build
```

The site is written to `Client/public/`: about 4,950 files, 2 GB, including
734 HTML files (60 page files x 12 locales, the 404 pages, and the HTML files
copied from `static/`). Files in `static/` are copied to `public/` as they
are. `public/` and `.cache/` are not committed; delete both to build from
scratch.

A clean build took about 2.5 minutes on a 24-core machine. Most of that time
goes to generating 2,887 image thumbnails with sharp, so expect it to take
longer on fewer cores. Two warnings are expected and do not fail the build:
`Plugin gatsby-source-filesystem is not compatible with your gatsby version`
and `Browserslist: caniuse-lite is outdated`.

To check the result locally, run `yarn gatsby serve` after the build: it
serves `public/` at http://localhost:9000/.

## Deploy

Jenkins (`.jenkins/Jenkinsfile`, `.jenkins/deploy.sh`) runs `yarn` and
`yarn build` in this folder for the branches `test.new`, `test.teststatic` and
`production.avs4you`, then uploads `public/` to S3 behind CloudFront. The
Jenkins agent has to run a Node version that `engines` allows; 14.21.3 from
`.nvmrc` is the one the build is tested with.

## Storybook

`package.json` also has `storybook` and `build-storybook` scripts for the
components in `stories/`. They are not part of the site build.

# AVS4YOU site

Source of www.avs4you.com.

| Folder | What it is |
| --- | --- |
| [`Client/`](Client/) | The site: a static site built with Next 16 and React 19, every page in 12 locales |
| `Server/` | A separate ASP.NET API, not part of the static site build |
| `.jenkins/` | The deploy pipeline: what it does and what the build machine needs, see [Deploy](Client/README.md#deploy) |

## Build the site

You need **Node.js 24** (see [`Client/.nvmrc`](Client/.nvmrc)) with the npm that comes with it.
All commands run in `Client/`:

```sh
cd Client
npm ci           # once, and after a change of package-lock.json
npm run dev      # http://localhost:3100/
npm run build    # the static site, written into Client/out/
npm run serve    # http://localhost:3101/ , shows Client/out/
```

[`Client/README.md`](Client/README.md) has the details: how the build
works, how styles are written, Storybook and how deploy works.

Every pull request is checked automatically (translations, design tokens, branch review, build); see
[Pull request check](Client/README.md#pull-request-check).

## License

[GNU AGPL v3](LICENSE).

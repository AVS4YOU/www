# AVS4YOU site

Source of www.avs4you.com.

| Folder | What it is |
| --- | --- |
| [`Client/`](Client/) | The site: a Gatsby 2 + React 16 static site, one page per locale for 12 locales |
| `Server/` | A separate ASP.NET API, not part of the static site build |
| `.jenkins/` | The deploy pipeline: builds `Client/` and uploads `Client/public` to S3 |

## Build the site

You need **Node.js 16.20.2** (see [`Client/.nvmrc`](Client/.nvmrc); any 14.x
from 14.15 and any 16.x also work, Node 12 does not) and **Yarn 1**. Node 18
and later work only locally, with a
[workaround](Client/README.md#local-work-on-node-18-and-later-not-for-deploy),
and not for deploy. All commands run in `Client/`:

```sh
cd Client
yarn install --frozen-lockfile   # about 2-3 minutes on a clean checkout
yarn develop                      # dev server at http://localhost:8000/
yarn build                        # static site into Client/public/, about 2.5 minutes
```

[`Client/README.md`](Client/README.md) has the details: how to switch Node
versions, what the build produces, the expected warnings and how deploy works.

Every pull request is checked automatically (translations, branch review, build); see
[Pull request check](Client/README.md#pull-request-check).

## License

[GNU AGPL v3](LICENSE).

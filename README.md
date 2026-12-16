# camelbee-website

The static website of [CamelBee](https://github.com/camelbee/camelbee): plain HTML and CSS, no build step.

- `docs/` is the website, served by GitHub Pages from the `main` branch. A push to `main` publishes it.
- `docs/camelbee/` only redirects old addresses (`/camelbee/...`) to the current pages.

Preview it locally:

```bash
python3 -m http.server 8000 --directory docs
```

When a new generator version is released, update the `docker run` command in `docs/index.html`.

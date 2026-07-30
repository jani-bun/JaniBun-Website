# Radio Girl web player

`Radio Girl` is a valid 128 KB Game Boy Color-only ROM. Its cartridge header and
both checksums are correct.

## Preview it locally

This page must be served over HTTP; opening `index.html` directly from Finder
will not work reliably.

From this folder, run:

```sh
python3 -m http.server 8080
```

Then visit <http://localhost:8080>.

## Add it to a website

Upload these two files together, keeping their names unchanged:

- `index.html`
- `radio-girl.gb`

The player loads the stable EmulatorJS Game Boy core from its public CDN, so the
visitor needs an internet connection. It supports Game Boy Color, keyboard,
touch controls, and gamepads.

If your existing website is a single-page app, host this folder as its own page
and embed that page with an `iframe`.

```html
<iframe
  src="/game/index.html"
  title="Play Radio Girl"
  width="820"
  height="720"
  allow="fullscreen; gamepad"
  loading="lazy"
></iframe>
```

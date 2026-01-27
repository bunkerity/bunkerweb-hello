<a href="https://github.com/bunkerity/bunkerweb">
  <p align="center">
    <img alt="BunkerWeb logo" src="https://github.com/bunkerity/bunkerweb/raw/master/misc/logo.png" height="100" width="350" />
  </p>
</a>

<p align="center">
  <img src="https://img.shields.io/badge/hello--page-bunkerweb-0b8a82" />
  <img src="https://img.shields.io/badge/image-nginx:stable--alpine-0b8a82" />
  <img src="https://img.shields.io/badge/license-AGPL--3.0-0b8a82" /><br />
  <img src="https://img.shields.io/github/last-commit/bunkerity/bunkerweb-hello" />
	<img src="https://img.shields.io/github/actions/workflow/status/bunkerity/bunkerweb-hello/main.yml?branch=dev&label=CI%2FCD" />
</p>

<p align="center">
	🌐 <a href="https://www.bunkerweb.io/?utm_campaign=self&utm_source=github">Website</a>
	 &#124;
	🤝 <a href="https://panel.bunkerweb.io/?utm_campaign=self&utm_source=github">Panel</a>
	 &#124;
	📓 <a href="https://docs.bunkerweb.io/?utm_campaign=self&utm_source=github">Documentation</a>
	 &#124;
	👨‍💻 <a href="https://demo.bunkerweb.io/?utm_campaign=self&utm_source=github">Demo</a>
	 &#124;
	📱 <a href="https://demo-ui.bunkerweb.io/?utm_campaign=self&utm_source=github">Demo UI</a>
	 &#124;
	🧩 <a href="https://github.com/bunkerity/bunkerweb-templates">Templates</a>
	 &#124;
	🛡️ <a href="https://github.com/bunkerity/bunkerweb/raw/v1.6.8-rc2/examples">Examples</a>
	<br/>
	💬 <a href="https://discord.com/invite/fTf46FmtyD">Chat</a>
	 &#124;
	📝 <a href="https://github.com/bunkerity/bunkerweb/discussions">Forum</a>
	 &#124;
	📝 <a href="https://community.bunkerweb.io/?utm_campaign=self&utm_source=github">Community</a>
	 &#124;
	🗺️ <a href="https://www.bunkerweb.io/threatmap/?utm_campaign=self&utm_source=github">Threatmap</a>
	&#124;
	📊 <a href="https://status.bunkerweb.io/?utm_campaign=self&utm_source=github">Status</a>
	&#124;
	🔎 <a href="https://forms.gle/e3VgymAteYPnwM1j9">Feedback</a>
</p>

> 🛡️ Make security by default visible.

# BunkerWeb Hello

BunkerWeb Hello is a minimal, branded request inspector that surfaces the most
useful request details for quick troubleshooting, demos, and edge debugging.
It pairs a clean UI with safe rendering of untrusted data.

## Why BunkerWeb Hello?

- **Instant visibility**: client IP, request details, server identity, headers.
- **Secure by default UX**: safe display of untrusted header values.
- **Drop-in demo**: a lightweight image that runs anywhere Docker runs.
- **BunkerWeb tone**: aligned with the project’s messaging and visuals.

## What it shows

- Client details: IP, forwarded headers, user agent.
- Request details: method, scheme, URI, protocol, request ID.
- Server details: hostname, server address, port.
- Headers: curated view plus an optional full header list.

## All headers endpoint

Use the "Headers (all)" panel to fetch `/headers`, which returns a JSON map
of all received request headers.

## Build

```sh
docker build -t bunkerweb-hello .
```

## Run

```sh
docker run --rm -p 80:80 bunkerweb-hello
```

Then visit `http://localhost`.

## Fonts

- `Courier Prime` is bundled locally under `html/fonts/courier-prime/`.
- `Don Jose` is bundled locally under `html/fonts/don-jose/`.

## License

This project is licensed under the GNU AGPLv3 license.

# Colab Calc

A shared calculator for the browser. Everyone who has it open sees the 10 most recent calculations, updated several times a second.

## How it works

- **Client:** a React app. You type or click an expression, and [math.js](https://mathjs.org) evaluates it in the browser.
- **Server:** a small Express API that keeps the last 10 results in memory, so the log clears when the server restarts.
- **Updates:** the client asks the server for the log every 300 ms.

| Endpoint | What it does |
|---|---|
| `GET /api/get_logs` | Returns the last 10 calculations, newest first |
| `POST /api/new_log` | Adds one, sent as `{ "log": "1+1 = 2" }` |

## Status

A small project from May 2020, no longer in development. Its dependencies are out of date.

## Run it locally

Use Node.js 14. `node-sass` 4 doesn't support newer versions.

```sh
git clone https://github.com/katekuehl/colab-calc.git
cd colab-calc
npm install
npm run server # API on http://localhost:3200
npm run client # in a second terminal: http://localhost:3000
```

The client calls a hosted copy of the API. To use your local server, replace `https://colab-calc.uc.r.appspot.com` with `http://localhost:3200` in both places in `src/App.js`.

## Code

- `src/App.js`: evaluates expressions and talks to the API
- `src/components/`: the calculator, its buttons and the log
- `server.js`: the API
- `app.yaml`, `server.yaml`: Google App Engine settings for the client and the API

## License

[MIT](LICENSE)

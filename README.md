# Express Routing Checkpoint

A simple Express website with three pages: Home, Our Services and Contact Us.

## Requirements

- Node.js 18 or newer
- npm

## Installation

```bash
npm install
```

## Start the website

```bash
npm start
```

Open http://localhost:3000 in your browser.

During development, you can use:

```bash
npm run dev
```

## Working-hours middleware

The custom middleware in `middleware/workingHours.js` allows access only:

- Monday to Friday
- From 09:00 inclusive to 17:00 exclusive
- Using the `Africa/Tunis` timezone

Outside these hours, Express responds with HTTP status `403` and displays `views/closed.html`.

Static files are served before the middleware so the closed page can still load its CSS.

## Routes

| URL | Page |
|---|---|
| `/` | Home |
| `/services` | Our Services |
| `/contact` | Contact Us |

## Run the tests

```bash
npm test
```

The tests cover the opening time, closing time, and weekend restrictions.

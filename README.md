# Weather Forecast

A small React application that shows the current weather for a city. Visitors sign in through Auth0, search for a city and get the temperature, conditions, pressure and humidity from the OpenWeather API.

![Weather results for Baguio, shown with sample data](docs/images/weather-results.jpg)

## Features

- Auth0 login, with the search page available only to signed-in users
- City search with specific messages for unknown cities, rate limits and outages
- Layout that shows every reading on phones and desktops

## Stack

React 19, React Router 7, Auth0 React SDK, Tailwind CSS 3, Vite 8, Vitest and Testing Library.

## Getting started

Requires Node.js 24, a free [OpenWeather](https://openweathermap.org/api) key and an [Auth0](https://auth0.com) single-page application.

```bash
npm ci
cp .env.example .env
npm run dev
```

| Variable            | Purpose                     |
| ------------------- | --------------------------- |
| `VITE_AUTH0_DOMAIN` | Auth0 tenant domain         |
| `VITE_AUTH0_CLIENT` | Auth0 application client ID |
| `VITE_OPEN_APIKEY`  | OpenWeather API key         |

In the Auth0 application settings, add `http://localhost:5173` to the allowed callback URLs, logout URLs and web origins. To sign in with GitHub, enable the GitHub social connection.

## Scripts

| Command                | Purpose                     |
| ---------------------- | --------------------------- |
| `npm run dev`          | Development server          |
| `npm test`             | Unit and component tests    |
| `npm run lint`         | ESLint                      |
| `npm run format:check` | Prettier check              |
| `npm run build`        | Production build in `dist/` |

## How it is organised

- `src/services/weather.js` owns the OpenWeather request, error messages and response mapping, so components never see the raw API response.
- `src/services/AuthProvider.jsx` configures Auth0 and returns users to the page they came from after login.
- `src/App.jsx` holds the routes and decides what signed-in and signed-out visitors can open.

## Known limitations

- The OpenWeather key is part of the browser bundle, because there is no backend. The login screen controls access to the interface, not to the key. A public deployment should move the request behind a small server-side proxy.
- A static host must rewrite unknown paths to `index.html` so that refreshing `/home` works.
- Shows current conditions only, not a multi-day forecast.

## License

[GPL-3.0](LICENSE)

# Menki Gaming Academy

React frontend for Menki Gaming Academy's BGMI scrims, tournaments, training library, and
player/team portal.

## Development

```sh
npm install
npm run dev
```

Run the project checks before submitting changes:

```sh
npm run lint
npm run build
```

## Player portal

The current login, registration, and team features are a browser-only prototype backed by
`localStorage`. Do not use it to collect real passwords or personal information. Replace
the local demo storage with a secure backend authentication and database service before
production use.

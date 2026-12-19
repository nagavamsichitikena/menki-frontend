# Menki Gaming Academy

React frontend for Menki Gaming Academy's BGMI scrims, tournaments, training library, and
player/team portal.

## Development

Set the API origin in `.env.local` (without a trailing slash):

```env
VITE_API_URL=https://your-ecs-express-url
```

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

Registration, login, and session restoration use `POST /api/auth/register`,
`POST /api/auth/login`, and `GET /api/auth/me`. The returned JWT is stored in browser
`localStorage` and sent as a bearer token when fetching the signed-in profile. Configure
the frontend API origin with `VITE_API_URL`.

The team creation and joining features remain browser-local because the supplied API
contract does not include team endpoints. Previous demo accounts stored in the browser
are not migrated; players must register with the API.

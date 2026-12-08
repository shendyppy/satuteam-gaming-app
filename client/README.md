# Satuteam client

React app built with [Vite](https://vite.dev).

```sh
npm install
npm run dev      # dev server on http://localhost:5173
npm test         # vitest
npm run build    # production build in build/
```

The Redux actions call the API at `VITE_API_URL` (default `http://localhost:3001`, the server's default port). Set it in `client/.env.local` to point at a deployed server.

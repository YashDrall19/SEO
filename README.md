# RankPilot frontend

Install the locked dependencies with `npm ci` and set the two API URLs in `.env.local` using `.env.example`. Run `npm run dev` for development. Run `npm run typecheck` and `npm run build` before release.

## Admin navigation

`lib/admin-routes.ts` maps each URL to a page. The first entry is the default for `/admin`. Each route works as a direct link, including after sign-in, reload, Back and Forward. Desktop and mobile navigation use the same list.

To add a tab, import its component and icon in that file and append an entry to `adminRoutes`.

```ts
{ href: '/admin/reports', label: 'Reports', icon: FileText, page: Reports },
```

Use a unique path under `/admin/` without a trailing slash or query. The catch-all page handles nested paths too. Put tab-specific data loading in the component, following `components/admin/pages.tsx`. Protect each new API endpoint with the appropriate Django permission. Hiding a link does not restrict API access.

## Browser sign-in

Set `BACKEND_API_URL` to the Django API base ending in `/api/v1` at build time. Next forwards `/api/rankpilot/` to that base. Keep the proxy on the frontend origin and pass through cookies, Origin and CSRF headers. Do not cache API responses. Use a trusted HTTPS endpoint in production. `NEXT_PUBLIC_API_URL` is visible to visitors and must contain only the public API base URL.

Use `apiRequest` for authenticated calls. The browser session uses an HttpOnly cookie. The request helper supplies the CSRF header for mutations. Public requests use `auth: false` and omit credentials. Existing browser and API sessions from before the change require a new login.

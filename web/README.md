# CampusHub web (Next.js)

The frontend for CampusHub. It talks to the Express API in `../backend`.

```bash
npm install
npm run dev      # http://localhost:3201, expects the API on http://127.0.0.1:5501
npm run check    # formatting, lint and production build: run before committing
npm run format   # apply formatting
npm start        # production: needs a Node process; keep /api proxied to the backend
```

## Folder structure

```
src/
  app/          Routes only. Each page.js picks a view and guards access.
  features/     One folder per business area.
    auth/       login, register, password reset, session, roles
    posts/      listing, details, filters, create, edit, profile
    admin/      dashboard: moderation, posts, users
    site/       visitor statistics
  components/   UI with no business rules, usable by any feature.
    form/       form controls bound to react-hook-form
    shared/     page layout, loading/error/empty states, confirm dialog
    layout/     navbar, footer, app shell
    ui/         shadcn/ui primitives (generated)
  hooks/        reusable React hooks
  lib/          HTTP client and pure helpers
  config/       routes, site details, SEO
```

Inside a feature: `api.js` (requests), `schemas.js` (form rules), `constants.js`,
`components/` and `views/` (whole screens).

## Where to change things

| To change                        | Edit                                   |
| -------------------------------- | -------------------------------------- |
| A URL                            | `config/routes.js`                     |
| Contact details, footer links    | `config/site.js`                       |
| Categories, statuses, limits     | `features/posts/constants.js`          |
| Validation messages and rules    | `features/*/schemas.js`                |
| Post form inputs (new and edit)  | `features/posts/components/post-fields.jsx` |
| A dashboard tab                  | `features/admin/views/dashboard-view.jsx` |

## Conventions

- Components never call `http` directly; add a function to the feature's `api.js`.
- Load data with `useApiData`; run writes with `runAction`, which shows the toast.
- Build forms with `useZodForm`, `<Form>` and the controls in `components/form`.
- If markup appears twice, move it into a component.
- `components/` should not depend on a feature (`layout/` is the exception).

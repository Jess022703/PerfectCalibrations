# Perfect Calibrations

Website for Perfect Calibrations Inc., a Puerto Rico calibration and cGMP compliance services company.

## Stack

- Next.js App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion

## Project Structure

```text
app/              Route pages, layout, and global CSS
components/       Shared UI components
lib/site.ts       Site-wide constants for nav, phone, location, and company data
public/           Static assets such as logo and icons
```

## Commands

```bash
npm run dev
npm run lint
npm run build
npm run start
```

Open `http://localhost:3000` after starting the dev server.

## Maintenance Notes

- Update shared phone, location, company name, and navigation in `lib/site.ts`.
- Keep non-interactive UI as server components when possible.
- Use client components only for browser state, form handling, or animations.
- Run `npm run lint` and `npm run build` before deploying.

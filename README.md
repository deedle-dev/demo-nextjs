# demo-nextjs

A small blog written with Next.js, using the app router, and Prisma.

It has security holes, bugs and slow code in it **on purpose**.
It is the code behind [Deedle's example Next.js report](https://deedle.dev/example/nextjs).
[Deedle](https://deedle.dev) reviews code with fixed rules and no AI.

> [!WARNING]
> Don't deploy this, and don't copy code from it. It is insecure on
> purpose. The keys and passwords in it are made up.

## What it is for

- **Read a report beside its code.** Findings in [the example report](https://deedle.dev/example/nextjs)
  link to their lines here.
- **Try a code scanner on it.** [PLANTED.md](PLANTED.md) lists the planted
  mistakes and where each one is, so you can see what a tool finds and
  what it misses.
- **Compare wrong with right.** Most mistakes sit beside the same job done
  properly.

## What the blog does

- Posts with tags, drafts, comments and files
- Accounts: sign in, settings, and reset a forgotten password
- A dashboard, search, a reading list and a page for the authors
- Purchases, their receipts, memberships, and payments through Stripe
- Server actions beside the API routes

## Built with

- Node.js 22 and TypeScript 5.6
- Next.js 15 and React 19
- PostgreSQL, through Prisma 5.22
- NextAuth 5 (beta)
- Stripe

## Layout

| Where | What |
|---|---|
| `src/app/` | The pages, their layouts and the server actions |
| `src/app/api/` | The API routes |
| `src/components/` | What the pages are made of |
| `src/lib/` | What the pages and routes share |
| `src/auth.ts`, `src/middleware.ts` | Signing in, and which pages need it |
| `src/pages/` | A few pages still on the older pages router |
| `prisma/schema.prisma` | The models |

## Scan it yourself

1. Fork this repository, or download it.
2. Make a free account at [deedle.dev](https://deedle.dev).
3. Pick your fork, or choose **Scan a folder** and pick your copy.

## Running it

It is made to be read and scanned, not run, so there are no set-up steps.
Some of the planted mistakes may stop parts of it from working.

## The same blog in other frameworks

[Django](https://github.com/deedle-dev/demo-django), [Flask](https://github.com/deedle-dev/demo-flask), [FastAPI](https://github.com/deedle-dev/demo-fastapi) and [Express](https://github.com/deedle-dev/demo-express)

## Licence

[MIT](LICENSE). Use the code as you like. It has mistakes in it on purpose,
so don't build on it.

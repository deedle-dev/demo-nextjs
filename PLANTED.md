# What is planted in demo-nextjs

The mistakes put in this repository on purpose, each with the file it is
in and the code of the [Deedle rule](https://deedle.dev/rules) that finds
it. Most sit beside the same job done properly, which no rule should
report.
A row with the code `none` looks like a mistake and isn't one.

## Who can reach what

| File | Mistake | Code |
|---|---|---|
| `src/app/api/posts/[id]/route.ts` | `DELETE` takes out any post, with no login | SEC031 |
| `src/app/api/posts/[id]/archive/route.ts` | `POST` changes a post, with no login | SEC031 |
| `src/app/actions.ts` | `deleteComment` is a server action with no login | SEC031 |
| `src/pages/api/legacy/stats.ts` | A pages-router API route that writes with no login | SEC031 |
| `src/app/api/users/[id]/route.ts` | `GET` gives any user's record to anyone, with its password hash. Prisma makes the id with `cuid()`, in native code the store leaves out, so whether anyone can guess it is not known: the route is in the list of open routes, not SEC032 | SEC075 |
| `src/app/purchases/[id]/page.tsx` | The page shows any reader's purchase to anyone, by its id, which counts up. Only `GET` in `api/purchases`, behind a login, reads purchases otherwise, and only the reader's own | Listed: sends private records (SEC032) |
| `src/app/api/users/[id]/route.ts` | `PATCH` changes the user the request names, with every field it sent | SEC035, SEC091, SEC075 |
| `src/middleware.ts` | Reads the login and lets everyone through | SEC096 |
| `src/app/login/page.tsx` | Sends the visitor to whatever address the link says | SEC068 |
| `src/app/api/comments/route.ts` | `POST` takes the signed-in reader or, in their place, the address a cookie sends, so anyone can comment as anyone (`api/comments/mine` takes the session alone) | SEC031 |
| `src/app/api/drafts/route.ts` | `POST` renames any post: it tests what `client.check` gives back, which says nothing of who is signed in (`api/drafts/mine` tests the session the client holds) | SEC031 |
| `src/app/auth/confirm/page.tsx` | Sends the reader to the path `safeNext` gives back, which can start with `//` and so go to another site (`sameSiteNext` refuses such a path) | SEC068 |
| `src/app/api/webhooks/stripe-checked/route.ts` | No mistake: `POST` hands the Stripe signature to `constructEvent` in a `try` whose `catch` answers 400. The store keeps no Stripe code, so who it lets in is Not known, and it gives no SEC031 | none |

## Signing in

| File | Mistake | Code |
|---|---|---|
| `src/auth.ts` | The login gives back a user without looking at the password | SEC093 |
| `src/auth.ts` | The login compares the password as it was typed | SEC074 |
| `src/app/api/reset-password/route.ts` | The token is matched against a JSON value, which can be a filter | SEC097 |
| `src/app/api/reset-password/route.ts` | The new password is saved as it was typed | SEC076 |
| `scripts/seed.ts` | A password written in, with no hashing | SEC076 |
| `src/app/api/token/route.ts` | A login cookie any script on the page can read | SEC094 |
| `src/components/LoginForm.tsx` | A login token kept in `localStorage` | SEC095 |
| `src/lib/partners.ts` | A token read without checking its signature | SEC061 |
| `src/lib/partners.ts` | `partnerFrom` reads a token with `decode`, and `verifyPartnerToken` looks only at who it says sent it (`partnerCheckedOf` verifies the signature first) | SEC061 |
| `src/lib/vault.ts` | A token for a writer's scripts is signed with no expiry | SEC062 |
| `src/lib/vault.ts` | A draft's notes are encrypted in ECB mode | SEC087 |
| `src/lib/vault.ts` | A writer's export of their own posts is put on S3 for anyone to read | SEC065 |
| `package.json` | next-auth 5.0.0-beta.25 has known security advisories, two of them critical | VULN001 |

## The data

| File | Mistake | Code |
|---|---|---|
| `src/app/dashboard/page.tsx` | Counts the comments of each post, one query each, where the list could bring the counts | QRY002 |
| `src/app/api/posts/authors/route.ts` | Calls `getAuthor()`, which queries, once for each post | QRY002 |
| `src/app/authors/page.tsx` | Draws `<AuthorCard>`, a server component that queries, once for each post | QRY002 |
| `src/app/api/membership/route.ts` | Counts a member's memberships only to see whether there is one | QRY066 |
| `src/app/api/membership/route.ts` | Takes a payment with Stripe inside a transaction | QRY067 |
| `src/app/api/comments/route.ts` | Fetches every comment, with no `where` and no `take` (`api/tags` fetches every tag too, and is left alone, as the tags are a short list) | QRY014 |
| `src/components/PostComments.tsx` | Fetches every comment `/api/comments` sends, to keep the ones of one post | QRY063 |
| `src/lib/comments.ts` | Searches every comment `/api/comments` sent again for each reply | QRY091 |
| `src/components/RecentComments.tsx` | Reads only `id` and `text` of the comments `/api/comments` sends with every field | QRY163 |
| `src/app/api/posts/[id]/views/route.ts` | A write that is not waited for, of a count anyone can raise with no login | QRY058, SEC031 |
| `src/app/api/stats/route.ts` | A database client of its own, apart from the shared one | QRY059 |
| `src/app/api/stats/route.ts` | Counts posts twice, one value each, where one `groupBy` would do | QRY064 |
| `src/app/api/posts/drafts/route.ts` | Joins two filters with `&&`, so every user's drafts are listed | QRY062 |
| `src/app/api/posts/drafts/route.ts` | Fetches the posts to filter and add up in JavaScript | QRY063 |
| `src/app/api/posts/drafts/route.ts` | Asks the same `findMany` twice, with nothing changed in between | QRY064 |
| `src/app/api/posts/drafts/route.ts` | Awaits queries one after another, though none needs another's answer | QRY065 |
| `src/app/api/reset-password/route.ts` | Reads the user only to update it by its id, so a reset link can be used twice at once | QRY064 |
| `src/app/actions.ts` | Changes data and nothing refreshes the page | QRY060 |
| `src/app/posts/actions.ts` | Checks what was sent and never looks at the answer | QRY061 |
| `src/app/posts/actions.ts` | A `redirect()` inside a `try` whose `catch` stops it | QRY057 |
| `src/app/posts/actions.ts` | Sends the error's own text back | SEC016 |

The `updateMany` for `reset-password` and the `Promise.all` for
`drafts` take in lines that other fixes change: the token's check and
the password's hashing, and the filters. Those fixes go in the patch,
and the report says beside each of the two that its change was left out.

## The models

| File | Mistake | Code |
|---|---|---|
| `prisma/schema.prisma` | `Membership.fee` keeps money as a `Float` | MOD003 |
| `prisma/schema.prisma` | `Membership.member` sets `memberId` to null on delete, but it can't be null, so deleting the user fails | MOD011 |
| `prisma/schema.prisma` | `Membership.updatedAt` is set when the row is made and never again (`renewedAt` has `@updatedAt`) | MOD013 |
| `prisma/schema.prisma` | `Post.authorId` has no index, which PostgreSQL never makes for a foreign key (`Comment` has both of its own) | MOD014 |
| `prisma/schema.prisma` | `Post` is filtered by `title` in `api/posts/by-title`, and `title` has no index | MOD015 |

## What a visitor sends

| File | Mistake | Code |
|---|---|---|
| `src/app/api/search/route.ts` | Puts the search text into a raw query | SEC026 |
| `src/app/api/search/route.ts` | The search pattern starts with `%`, so no index can be used (a trigram index serves it on PostgreSQL) | QRY072 |
| `src/app/api/authors/lookup/route.ts` | Wraps `email` in `LOWER()` in raw SQL, so PostgreSQL can't use its index | QRY070 |
| `src/app/api/authors/lookup/route.ts` | Sorts every post in a random order to keep one | QRY071 |
| `src/lib/cleanup.ts` | `deleteComment` is meant for one comment, but with no `WHERE` it deletes them all (`removeComment` picks the row) | QRY068 |
| `src/lib/cleanup.ts` | `untitledPosts` compares with `= NULL`, which is never true | QRY069 |
| `src/lib/cleanup.ts` | `commentsWithNoReplies` uses `NOT IN` over `parentId`, which a comment that is no reply leaves NULL, so it finds none | QRY073 |
| `src/app/api/calc/route.ts` | Runs what it is sent as code | SEC020 |
| `src/app/api/thumbnail/route.ts` | Puts the visitor's text into a shell command | SEC021 |
| `src/app/api/files/[name]/route.ts` | Uses a part of the address as a path | SEC079 |
| `src/app/api/preview/route.ts` | Fetches whatever address it is given | SEC080 |
| `src/app/api/email-preview/route.ts` | Makes the visitor's text part of a template | SEC081 |
| `src/app/api/webhooks/stripe/route.ts` | Believes any payment event posted to it, so anyone can make a user pro with no login | SEC067, SEC031 |
| `src/app/api/me/route.ts` | Sends back the caller's own origin as allowed, with credentials | SEC010 |
| `src/app/posts/[id]/page.tsx` | Writes the post and its data into the page unescaped | SEC039 |
| `src/lib/partners.ts` | Turns certificate checking off, and calls with no timeout | SEC060, QRY040 |
| `src/app/api/partners/prices/route.ts` | `POST` asks the partner for a price for each id it is sent, all at once, however many there are | QRY322 |

## What only Next.js has

| File | Mistake | Code |
|---|---|---|
| `next.config.ts` | Images fetched from any address, SVGs with a policy that lets their scripts run, actions from any `*.vercel.app`, source maps sent, type errors ignored | SEC098, SEC099, SEC100, SEC101, PROJ006 |
| `.env.example` | A secret named `NEXT_PUBLIC_`, so it is sent to the browser | SEC092 |
| `package.json` | Next.js 15.0.3 has known advisories that apply to this app, and more known for it that are not checked against its code, among them GHSA-2464-fhr4-w9xw | VULN002 |
| `src/app/(marketing)/pricing/page.tsx` | `getStaticProps` in the app router, where it never runs | STR052 |
| `src/app/account/page.tsx` | A static page that reads the login | STR058 |
| `src/app/api/health/route.ts` | `get` where Next.js only calls `GET` | STR051 |
| `src/app/api/token/route.ts`, `src/app/tags/[tag]/page.tsx` | `cookies()` and `params` read without `await` | UPG002 |
| `src/components/AdminPanel.tsx` | A browser component that brings in Stripe's server library | STR053 |
| `src/components/ApiStatus.tsx` | A setting read in the browser, where it is always empty | STR057 |
| `src/components/BackButton.tsx` | `next/router` in the app router | STR054 |
| `src/middleware.ts` | Prisma on the edge runtime | STR056 |
| `src/pages/about.tsx` | `/about` answered by both routers | STR055 |
| `src/app/api/drafts/clear/route.ts` | `GET` deletes the signed-in writer's drafts, so a link on any other site can do it as them | SEC078 |
| `src/lib/reading-list.ts` | `cookies()` read inside `unstable_cache`, which Next.js refuses | QRY317 |
| `src/app/reading-list/page.tsx` | `revalidatePath()` called while the page renders, which Next.js 15 refuses | QRY319 |
| `src/app/reading-list/page.tsx` | A function handed to the client component `<ReadingList>` as a prop | STR086 |
| `src/components/ReadingList.tsx` | `window` read while the component draws, which Next.js also does on the server (`navigator` is read only behind `typeof navigator`) | STR103 |
| `src/components/ReadingList.tsx` | `useEffect` handed an `async` function | QRY318 |
| `src/components/ReadingList.tsx` | `JSON.parse` of a value from the address, with nothing to catch bad text | HYG016 |
| `src/components/Spoiler.tsx` | `useState` is called only when there is text, after an `if` that returns | QRY321 |

## Open on purpose

Anyone can reach these routes. Each is in the report's list of open
routes, with why it is no finding. None of them is a mistake.

| File | Why it is no finding | Code |
|---|---|---|
| `src/app/api/contact/route.ts` | `POST` adds notes that only `api/inbox`, behind a login, reads. It fills the editors' inbox | none |
| `src/app/api/forgot-password/route.ts` | `POST` puts a token made at random in the account's row, as a password reset starts | none |
| `src/app/api/reset-password/route.ts` | `POST` changes only the account whose token the caller sends, which `forgot-password` makes at random. Only someone sent the link can use it | none |
| `src/app/api/setup/route.ts` | `POST` runs only while there is no user. It makes the first account and the first tag, as a first run's set-up does | none |
| `src/app/api/receipts/[code]/route.ts` | `GET` finds a purchase by the key in its receipt's link, which `POST` in `api/purchases` makes at random for each purchase. Only someone sent the link can open it | none |

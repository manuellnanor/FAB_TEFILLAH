# FAB Tefillah

A Next.js App Router project built with TypeScript, Tailwind CSS, and an embedded Sanity Studio.

## Local setup

Install dependencies and start the app:

```bash
npm install
npm run dev
```

The website runs at [http://localhost:3000](http://localhost:3000), and Sanity Studio runs at [http://localhost:3000/studio](http://localhost:3000/studio).

## Connect Sanity

1. Create a project at [sanity.io/manage](https://www.sanity.io/manage).
2. Copy `.env.local.example` to `.env.local`.
3. Replace `your-project-id` with the Sanity project ID.
4. Restart the development server.
5. Open `/studio`, create a Page, and set its slug to `home`.

The homepage reads the title and tagline from that document. Without Sanity credentials, it displays safe starter content.

## Commands

```bash
npm run dev
npm run lint
npm run build
npm run sanity:deploy
npm run sanity:manage
```

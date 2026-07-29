import { prisma } from "@/lib/prisma";
import { parseTags } from "@/lib/tags";

export default async function Home() {
  const links = await prisma.link.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Link Manager</h1>
        <p className="text-sm text-neutral-500">
          Next.js, TypeScript, Tailwind, Prisma, and SQLite are ready.
        </p>
      </header>

      <section className="rounded-xl border border-neutral-200 p-6 dark:border-neutral-800">
        <h2 className="mb-4 text-lg font-medium">Saved links</h2>
        {links.length === 0 ? (
          <p className="text-sm text-neutral-500">
            No links yet. Run <code className="rounded bg-neutral-100 px-1 py-0.5 dark:bg-neutral-900">npm run db:push</code>{" "}
            to create the database, then add links via Prisma Studio or your app.
          </p>
        ) : (
          <ul className="space-y-4">
            {links.map((link) => {
              const tags = parseTags(link.tags);

              return (
              <li
                key={link.id}
                className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      {link.title}
                    </a>
                    <p className="mt-1 text-xs text-neutral-500">{link.url}</p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-1 text-xs ${
                      link.read
                        ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                    }`}
                  >
                    {link.read ? "Read" : "Unread"}
                  </span>
                </div>
                {tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600 dark:bg-neutral-900 dark:text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </li>
            );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}

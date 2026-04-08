import Link from "next/link";

export default function Home() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen px-6"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-lg text-center">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-6 border"
          style={{
            color: "var(--muted-foreground)",
            borderColor: "var(--border)",
            background: "var(--muted)",
          }}
        >
          Phase 1 — Structure & Navigation
        </div>

        <h1
          className="text-4xl font-semibold tracking-tight mb-4"
          style={{ color: "var(--foreground)" }}
        >
          Bienvenue sur MonApp
        </h1>

        <p
          className="text-base leading-7 mb-8"
          style={{ color: "var(--muted-foreground)" }}
        >
          L&apos;application est prête. Explorez le tableau de bord ou configurez vos paramètres.
        </p>

        <div className="flex items-center justify-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex h-10 items-center justify-center rounded-md px-5 text-sm font-medium transition-opacity hover:opacity-80"
            style={{
              background: "var(--primary)",
              color: "var(--primary-foreground)",
            }}
          >
            Tableau de bord
          </Link>
          <Link
            href="/settings"
            className="inline-flex h-10 items-center justify-center rounded-md border px-5 text-sm font-medium transition-colors"
            style={{
              borderColor: "var(--border)",
              color: "var(--foreground)",
            }}
          >
            Paramètres
          </Link>
        </div>
      </div>
    </div>
  );
}
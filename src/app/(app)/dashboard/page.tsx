export default function DashboardPage() {
  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1
          className="text-2xl font-semibold tracking-tight mb-1"
          style={{ color: "var(--foreground)" }}
        >
          Tableau de bord
        </h1>
        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          Vue d&apos;ensemble de votre activité.
        </p>
      </div>

      {/* Cards placeholder */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {[
          { label: "Utilisateurs", value: "—" },
          { label: "Revenus", value: "—" },
          { label: "Commandes", value: "—" },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-xl border p-5"
            style={{
              background: "var(--background)",
              borderColor: "var(--border)",
            }}
          >
            <p className="text-xs font-medium mb-2" style={{ color: "var(--muted-foreground)" }}>
              {card.label}
            </p>
            <p className="text-2xl font-semibold" style={{ color: "var(--foreground)" }}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Placeholder content */}
      <div
        className="rounded-xl border p-5"
        style={{ background: "var(--background)", borderColor: "var(--border)" }}
      >
        <p className="text-sm font-medium mb-3" style={{ color: "var(--foreground)" }}>
          Activité récente
        </p>
        <div
          className="rounded-lg p-8 text-center text-sm"
          style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
        >
          Les données s&apos;afficheront ici — Phase 2 (fetching de données)
        </div>
      </div>
    </div>
  );
}
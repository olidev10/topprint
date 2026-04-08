export default function SettingsPage() {
  return (
    <div className="p-6 md:p-8 max-w-2xl">
      <div className="mb-8">
        <h1
          className="text-2xl font-semibold tracking-tight mb-1"
          style={{ color: "var(--foreground)" }}
        >
          Paramètres
        </h1>
        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          Gérez les préférences de votre compte.
        </p>
      </div>

      {/* Section profil */}
      <div
        className="rounded-xl border mb-4"
        style={{ background: "var(--background)", borderColor: "var(--border)" }}
      >
        <div className="p-5 border-b" style={{ borderColor: "var(--border)" }}>
          <h2 className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
            Profil
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
            Vos informations personnelles.
          </p>
        </div>
        <div className="p-5">
          <div
            className="rounded-lg p-6 text-center text-sm"
            style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
          >
            Formulaire de profil — Phase 2 (React Hook Form + Zod)
          </div>
        </div>
      </div>

      {/* Section sécurité */}
      <div
        className="rounded-xl border"
        style={{ background: "var(--background)", borderColor: "var(--border)" }}
      >
        <div className="p-5 border-b" style={{ borderColor: "var(--border)" }}>
          <h2 className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
            Sécurité
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
            Mot de passe et authentification.
          </p>
        </div>
        <div className="p-5">
          <div
            className="rounded-lg p-6 text-center text-sm"
            style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
          >
            Gestion du mot de passe — Phase 3 (NextAuth.js)
          </div>
        </div>
      </div>
    </div>
  );
}
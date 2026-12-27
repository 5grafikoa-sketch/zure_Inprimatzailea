import { useState, type FormEvent } from "react";
import { mailto, send, type SendResult } from "../lib/api";
import { btn } from "./ui";
import { FormResult } from "./FormResult";

const PROFILES: Record<string, string> = {
  artisan: "Artisan / Producteur",
  entreprise: "Entreprise / Commerce",
  association: "Association / Club",
  collectivite: "Collectivité / Mairie",
  particulier: "Particulier",
};

export function SubscriberForm({ full = false }: { full?: boolean }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [profile, setProfile] = useState("entreprise");
  const [sampleKit, setSampleKit] = useState(true);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SendResult | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setResult(await send("/api/subscribers", { email, name: name || null, organization: organization || null, profile, wantsSampleKit: sampleKit }));
    setBusy(false);
  }

  const mail = mailto("Liste prioritaire 2027 · nuancier papier", [
    ["E-mail", email],
    ["Nom", name],
    ["Structure", organization],
    ["Profil", PROFILES[profile]],
    ["Nuancier papier 2027 gratuit", sampleKit ? "Oui, je le réserve" : "Non"],
  ]);

  if (result && result.status !== "rejected") {
    return <FormResult result={result} mailHref={mail} success="Vous êtes sur la liste prioritaire de l’Atelier." onReset={() => setResult(null)} />;
  }

  return (
    <form onSubmit={submit} className="space-y-3 text-left">
      <div className="grid gap-3 sm:grid-cols-2">
        <label>
          <span className="label">Adresse e-mail *</span>
          <input type="email" required className="field" placeholder="Votre adresse e-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          <span className="label">Votre profil</span>
          <select className="field" value={profile} onChange={(e) => setProfile(e.target.value)}>
            {Object.entries(PROFILES).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {full && (
          <>
            <label>
              <span className="label">Prénom & nom</span>
              <input className="field" placeholder="Ex. Amaia Etchepare" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              <span className="label">Entreprise / Association</span>
              <input className="field" placeholder="Facultatif" value={organization} onChange={(e) => setOrganization(e.target.value)} />
            </label>
          </>
        )}
      </div>
      <label className="flex cursor-pointer items-start gap-3 rounded-[12px] border border-brand-pale bg-brand-pale/20 p-3">
        <input type="checkbox" checked={sampleKit} onChange={(e) => setSampleKit(e.target.checked)} className="mt-1 h-4 w-4 accent-brand" />
        <span>
          <strong className="text-[14px]">Je souhaite réserver mon nuancier papier 2027 gratuit</strong>
          <span className="block text-[13px] text-title">
            À retirer à l’atelier dès l’ouverture (Munken, Cyclus recyclé, kraft, vernis & grammages réels).
          </span>
        </span>
      </label>
      {result?.status === "rejected" && <FormResult result={result} mailHref={mail} success="" />}
      <button type="submit" disabled={busy} className={btn("brand", "w-full sm:w-auto")}>
        → Je réserve mon nuancier gratuit
      </button>
    </form>
  );
}

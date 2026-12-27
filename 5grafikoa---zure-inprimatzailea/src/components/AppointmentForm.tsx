import { useState, type FormEvent } from "react";
import { mailto, send, type SendResult } from "../lib/api";
import { cn } from "../utils/cn";
import { btn } from "./ui";
import { FormResult } from "./FormResult";

const MODES = [
  {
    id: "atelier",
    label: "Autour d’un café",
    sub: "LUTXI Mintegia · Donazaharre",
    icon: "M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 11h1.5a2.5 2.5 0 0 1 0 5H15.5M8 3v3M12 3v3",
  },
  {
    id: "telephone",
    label: "Appel 15–30 min",
    sub: "On vous rappelle",
    icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  },
  { id: "visio", label: "Visioconférence", sub: "À distance", icon: "M3 5h18v12H3zM8 21h8M12 17v4" },
];
const SLOTS = ["Matin (9h – 12h)", "Début d’après-midi (14h – 16h)", "Fin de journée (16h – 18h)", "Samedi matin (9h – 12h)"];
const TOPICS = [
  "Projet d’impression / double devis",
  "Identité visuelle & logo",
  "Création ou refonte de site web",
  "Formation / coaching personnalisé",
  "Pré-commande ouverture janvier 2027",
  "Autre renseignement",
];

export function AppointmentForm() {
  const [mode, setMode] = useState("atelier");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [slot, setSlot] = useState(SLOTS[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SendResult | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setResult(await send("/api/appointments", { name, email, phone, meetingMode: mode, preferredSlot: slot, topic, message: message || null }));
    setBusy(false);
  }

  const mail = mailto(`Demande d’échange · ${topic}`, [
    ["Format", MODES.find((m) => m.id === mode)?.label],
    ["Sujet", topic],
    ["Créneau souhaité", slot],
    ["Nom", name],
    ["Téléphone", phone],
    ["E-mail", email],
    ["Message", message],
  ]);

  if (result && result.status !== "rejected") {
    return <FormResult result={result} mailHref={mail} success="Nous vous recontactons très vite pour confirmer le créneau." onReset={() => setResult(null)} />;
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <fieldset>
        <legend className="label">Format de l’échange (gratuit & sans engagement)</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => setMode(m.id)}
              className={cn(
                "rounded-[12px] border p-3 text-center transition-colors",
                mode === m.id ? "border-brand bg-brand-pale/35" : "border-brand-line bg-white hover:border-brand",
              )}
            >
              <svg viewBox="0 0 24 24" className="mx-auto mb-1 h-6 w-6 text-brand" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={m.icon} />
              </svg>
              <span className="block font-display text-[15px] font-semibold">{m.label}</span>
              <span className="block text-[12.5px] text-title">{m.sub}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        <label>
          <span className="label">Sujet principal</span>
          <select className="field" value={topic} onChange={(e) => setTopic(e.target.value)}>
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="label">Créneau souhaité</span>
          <select className="field" value={slot} onChange={(e) => setSlot(e.target.value)}>
            {SLOTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="label">Nom complet *</span>
          <input required className="field" placeholder="Votre nom" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          <span className="label">Téléphone *</span>
          <input required type="tel" className="field" placeholder="06 00 00 00 00" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
      </div>
      <label className="block">
        <span className="label">E-mail *</span>
        <input required type="email" className="field" placeholder="vous@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="block">
        <span className="label">Quelques mots sur votre projet (facultatif)</span>
        <textarea rows={3} className="field" placeholder="Parlez-moi de vos besoins, délais ou questions..." value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      {result?.status === "rejected" && <FormResult result={result} mailHref={mail} success="" />}
      <button type="submit" disabled={busy} className={btn("brand", "w-full")}>
        → Demander cet échange gratuit
      </button>
    </form>
  );
}

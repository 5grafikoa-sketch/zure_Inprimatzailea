import { CONTACT } from "../data/content";

export type SendResult =
  | { status: "sent"; data: Record<string, any> }
  | { status: "rejected"; message: string }
  | { status: "offline" };

async function parse(response: Response): Promise<SendResult> {
  if (!response.headers.get("content-type")?.includes("application/json")) return { status: "offline" };
  const data = await response.json();
  if (!response.ok) return { status: "rejected", message: data.error ?? "Impossible d’envoyer votre demande." };
  return { status: "sent", data };
}

/**
 * Envoie vers l'API existante (/api/...) lorsqu'elle est disponible sur le même domaine.
 * Sinon renvoie "offline" : l'interface propose alors un e-mail pré-rempli.
 */
export async function send(endpoint: string, payload: unknown): Promise<SendResult> {
  try {
    return await parse(
      await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }),
    );
  } catch {
    return { status: "offline" };
  }
}

export async function upload(file: File): Promise<SendResult> {
  try {
    const body = new FormData();
    body.append("file", file);
    return await parse(await fetch("/api/uploads", { method: "POST", body }));
  } catch {
    return { status: "offline" };
  }
}

export async function track(ref: string, email: string): Promise<SendResult> {
  try {
    return await parse(await fetch(`/api/quotes/track?${new URLSearchParams({ ref, email })}`));
  } catch {
    return { status: "offline" };
  }
}

export function mailto(subject: string, lines: Array<[string, string | number | null | undefined]>) {
  const details = lines
    .filter(([, value]) => value !== "" && value !== null && value !== undefined)
    .map(([label, value]) => `${label} : ${value}`)
    .join("\n");
  const body = `Bonjour,\n\n${details}\n\nMerci !`;
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

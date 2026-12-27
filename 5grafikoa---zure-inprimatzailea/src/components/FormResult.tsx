import type { SendResult } from "../lib/api";
import { CONTACT } from "../data/content";
import { btn } from "./ui";

export function FormResult({
  result,
  mailHref,
  success,
  onReset,
}: {
  result: SendResult;
  mailHref: string;
  success: string;
  onReset?: () => void;
}) {
  if (result.status === "rejected") {
    return (
      <p role="alert" className="rounded-[12px] border border-brand-rust/40 bg-brand-rust/5 p-3 text-[14px] text-brand-rust">
        {result.message}
      </p>
    );
  }

  const sent = result.status === "sent";
  return (
    <div role="status" className="rounded-[14px] border border-brand-olive/40 bg-brand-pale/25 p-5">
      <p className="font-display text-lg font-semibold text-brand">{sent ? "✓ Merci, c’est envoyé !" : "Votre demande est prête ✉️"}</p>
      <p className="mt-1 text-[15px]">
        {sent ? (
          <>
            {success}
            {result.data.quote?.reference && (
              <>
                {" "}
                Référence : <strong>{result.data.quote.reference}</strong>
              </>
            )}
          </>
        ) : (
          <>Envoyez-la en un clic par e-mail, ou appelez-nous au {CONTACT.phone}.</>
        )}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {!sent && (
          <a href={mailHref} className={btn("brand")}>
            → Envoyer par e-mail
          </a>
        )}
        {onReset && (
          <button type="button" onClick={onReset} className={btn("pale")}>
            Nouvelle demande
          </button>
        )}
      </div>
    </div>
  );
}

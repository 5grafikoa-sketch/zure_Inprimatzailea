import { useEffect, useState } from "react";

const TARGET = new Date("2027-01-15T09:00:00+01:00").getTime();

export function Countdown({ boxClass = "bg-white" }: { boxClass?: string }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const diff = TARGET - now;
  if (diff <= 0) {
    return <p className="text-center font-display text-xl font-semibold text-brand">🎉 L’atelier d’impression est ouvert !</p>;
  }

  const units = [
    { label: "Jours", value: Math.floor(diff / 86400000), color: "text-brand-yellow" },
    { label: "Heures", value: Math.floor(diff / 3600000) % 24, color: "text-brand" },
    { label: "Min", value: Math.floor(diff / 60000) % 60, color: "text-brand-olive" },
    { label: "Sec", value: Math.floor(diff / 1000) % 60, color: "text-brand-rust" },
  ];

  return (
    <div className="flex justify-center gap-2 sm:gap-3" role="timer" aria-label="Compte à rebours avant l’ouverture">
      {units.map((u) => (
        <div key={u.label} className={`w-[72px] rounded-[14px] py-3 text-center sm:w-[92px] ${boxClass}`}>
          <p className={`font-display text-2xl font-semibold tabular-nums sm:text-3xl ${u.color}`}>
            {String(u.value).padStart(2, "0")}
          </p>
          <p className="text-[12px] text-title">{u.label}</p>
        </div>
      ))}
    </div>
  );
}

import { useId, useState } from "react";
import { BlurFade } from "@/components/ui/blur-fade";
import { Eyebrow } from "@/components/brand";
import { cn } from "@/lib/utils";

// Calculateur de retour sur investissement : aucun prix affiché, seulement ce que rapporte un client signé.
// Valeurs de départ = le panier minimum des critères « Pour qui » (1 500 € par mois).
type Mode = "mois" | "projet";

const euros = (n: number) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(Math.max(0, Math.round(n))).replace(/ /g, " ") + " €";

function Field({ label, hint, children, htmlFor }: { label: string; hint?: string; children: React.ReactNode; htmlFor: string }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={htmlFor} className="label-mono text-ink-3">
        {label}
      </label>
      {children}
      {hint && <p className="text-[0.84rem] leading-snug text-ink-3">{hint}</p>}
    </div>
  );
}

const inputSkin =
  "h-12 w-full rounded-xl border border-line-2 bg-paper px-4 text-[1.05rem] font-semibold tabular-nums text-ink outline-none transition-colors focus:border-ink";

function Calculator() {
  const id = useId();
  const [mode, setMode] = useState<Mode>("mois");
  const [amount, setAmount] = useState(1500);
  const [months, setMonths] = useState(12);
  const [clients, setClients] = useState(3);

  const perClient = mode === "mois" ? amount * months : amount;
  const total = perClient * clients;

  return (
    <div className="rounded-[28px] bg-card p-5 shadow-float ring-1 ring-line sm:p-8 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Un client te paie" htmlFor={`${id}-a`}>
          <div className="flex gap-2">
            <input
              id={`${id}-a`}
              type="number"
              inputMode="numeric"
              min={0}
              step={100}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
              className={inputSkin}
            />
            <div role="group" aria-label="Unité" className="flex shrink-0 rounded-xl border border-line-2 bg-paper p-1">
              {(["mois", "projet"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                  className={cn(
                    "rounded-lg px-3 text-[0.88rem] font-semibold transition-colors",
                    mode === m ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {m === "mois" ? "/ mois" : "/ projet"}
                </button>
              ))}
            </div>
          </div>
        </Field>
        {mode === "mois" ? (
          <Field label="Il reste en moyenne" htmlFor={`${id}-m`} hint="En mois.">
            <input
              id={`${id}-m`}
              type="number"
              inputMode="numeric"
              min={1}
              max={60}
              value={months}
              onChange={(e) => setMonths(Number(e.target.value) || 0)}
              className={inputSkin}
            />
          </Field>
        ) : (
          <div className="hidden sm:block" />
        )}
      </div>

      <div className="mt-6 grid gap-2">
        <label htmlFor={`${id}-c`} className="flex items-baseline justify-between gap-4">
          <span className="label-mono text-ink-3">Clients signés grâce à nous</span>
          <span className="font-display text-[1.25rem] font-bold tabular-nums">{clients}</span>
        </label>
        <input
          id={`${id}-c`}
          type="range"
          min={1}
          max={10}
          value={clients}
          onChange={(e) => setClients(Number(e.target.value))}
          className="w-full accent-ink"
        />
      </div>

      {/* un carré par client signé : le premier rembourse l'accompagnement, les suivants restent pour toi */}
      <div className="mt-7 border-t border-line pt-6">
        <ul aria-hidden className="flex flex-wrap gap-1.5">
          {Array.from({ length: clients }, (_, i) => (
            <li key={i} className={cn("size-7 rounded-[6px] md:size-8", i === 0 ? "border-2 border-ink bg-paper" : "bg-ink")} />
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-[0.84rem] text-ink-3">
          <span className="inline-flex items-center gap-2">
            <span className="size-3 rounded-[3px] border-2 border-ink" /> le premier client rembourse l'accompagnement
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-3 rounded-[3px] bg-ink" /> les suivants, c'est pour toi
          </span>
        </div>

        <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2">
          <div className="bg-paper px-5 py-4">
            <dt className="text-[0.86rem] text-ink-3">Un client signé te rapporte</dt>
            <dd className="mt-1 font-display text-[1.7rem] leading-none font-extrabold tracking-[-0.03em] tabular-nums" aria-live="polite">
              {euros(perClient)}
            </dd>
          </div>
          <div className="bg-paper px-5 py-4">
            <dt className="text-[0.86rem] text-ink-3">
              {clients} client{clients > 1 ? "s" : ""} signé{clients > 1 ? "s" : ""}
            </dt>
            <dd className="mt-1 font-display text-[1.7rem] leading-none font-extrabold tracking-[-0.03em] tabular-nums" aria-live="polite">
              {euros(total)}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export function Roi() {
  return (
    <section id="roi" className="border-y border-line bg-paper-2 py-24 md:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-20">
        <BlurFade inView direction="up">
          <Eyebrow step={5}>Ce que ça rapporte</Eyebrow>
          <h2 className="display-section mt-4">
            Un seul client
            <br />
            rembourse tout.
          </h2>
          <p className="lead mt-6 max-w-[30em] text-ink-2">
            On ne travaille qu'avec des prestataires dont un client rapporte au moins 1&nbsp;500&nbsp;€ par mois, ou
            5&nbsp;000&nbsp;€ par projet. À ce niveau, notre accompagnement coûte moins que ce que te rapporte un seul
            client signé.
          </p>
          <p className="mt-5 max-w-[32em] text-[1rem] leading-relaxed text-ink-2">
            Le premier client rembourse donc l'investissement, et chaque client suivant te revient. Fais le calcul avec
            tes propres chiffres. Le prix exact, on le calcule ensemble pendant l'appel, ligne par ligne.
          </p>
        </BlurFade>
        <BlurFade inView direction="up" delay={0.08}>
          <Calculator />
        </BlurFade>
      </div>
    </section>
  );
}

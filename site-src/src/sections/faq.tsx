import { BlurFade } from "@/components/ui/blur-fade";
import { Eyebrow } from "@/components/brand";

const FAQ = [
  [
    "Combien de rendez-vous je vais avoir ?",
    "Ça dépend de ton marché. Dans certains, 5 rendez-vous, c'est énorme, alors que dans d'autres on en vise 50. C'est pour ça qu'on ne promet pas un chiffre au hasard : pendant l'appel, on fixe ton objectif en clients signés, à partir de ce que te rapporte un client.",
  ],
  [
    "Combien ça coûte ?",
    "Le prix dépend de ta niche et des canaux à lancer, donc on le calcule pendant l'appel, ligne par ligne. La règle de départ ne change pas : si un seul client signé ne couvre pas l'investissement, on ne démarre pas.",
  ],
  [
    "Vous écrivez vraiment en mon nom ?",
    "Oui. On prospecte depuis ton compte LinkedIn, puis par email. Avant le premier envoi, tu valides les messages, et aucun ne part sans ton accord.",
  ],
  [
    "C'est quoi, un signal ?",
    "Un fait public qui montre qu'il se passe quelque chose dans une entreprise : un recrutement, une levée de fonds, un nouveau dirigeant, un nouveau site. Un signal ne prouve pas un besoin, c'est pour ça qu'on qualifie chaque entreprise avant de la mettre dans ton agenda.",
  ],
  [
    "Et si mes appels ne signent pas assez ?",
    "Trouver les rendez-vous, c'est la moitié du travail. Si tes appels signent moins que tu le voudrais, on t'aide aussi à les convertir : ton discours, tes relances et ton suivi.",
  ],
  [
    "J'ai déjà payé une agence de prospection. Qu'est-ce qui change ?",
    "Tu as sûrement eu des rendez-vous avec des gens qui n'avaient ni projet ni budget. Ici, on écrit à partir d'un fait précis sur l'entreprise, puis on vérifie le projet avant de te passer le rendez-vous. Les refus et les silences, c'est nous qui les prenons.",
  ],
];

// « est-ce » reste d'un bloc : pas de coupure après le trait d'union
const keepHyphens = (s: string) =>
  s.split(/(\S+-\S+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));

export function Faq() {
  return (
    <section id="questions" className="pb-24 md:pb-32">
      <div className="wrap">
        {/* un filet sépare ce chapitre du précédent, posé sur le même fond */}
        <div className="grid gap-12 border-t border-line pt-16 md:gap-14 md:pt-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <BlurFade inView direction="up" className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow step={7}>Questions</Eyebrow>
            <h2 className="display-section mt-4">
              Les questions qu'on nous pose.
            </h2>
          </BlurFade>
          <div className="border-t border-ink">
            {FAQ.map(([q, a], i) => (
              <details key={q} className="group border-b border-line" open={i === 0}>
                <summary className="group/q -mx-3 flex min-h-11 cursor-pointer items-center justify-between gap-5 rounded-xl px-3 py-5 text-[1.06rem] leading-snug font-semibold tracking-[-0.015em] focus-visible:outline-offset-[-2px] md:gap-6 md:py-6 md:text-[1.18rem]">
                  <span className="text-balance">{keepHyphens(q)}</span>
                  <span
                    aria-hidden
                    className="relative flex size-8 shrink-0 items-center justify-center rounded-full border border-line-2 transition-colors group-hover/q:border-ink/40 group-open:border-ink group-open:bg-ink"
                  >
                    <span className="absolute h-[2px] w-3 rounded-full bg-ink transition-colors group-open:bg-paper" />
                    <span className="absolute h-3 w-[2px] rounded-full bg-ink transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="max-w-[38em] pb-6 text-[1rem] leading-relaxed text-ink-2 md:pr-14 md:pb-7 md:text-[1.04rem]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

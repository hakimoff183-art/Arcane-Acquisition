import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { CheckBadge, Eyebrow, Icon } from "@/components/brand";
import { SITE } from "@/config";

// Ce qu'on fait pendant l'appel (repris de la vidéo : « on regardera ensemble ton marché et ce qu'on peut aller chercher »).
const CALL = [
  "On regarde ton marché et les signaux qu'on peut y repérer.",
  "On calcule ce que te rapporte un client, puis l'objectif en clients signés.",
  "Si un seul client ne couvre pas l'investissement, on te le dit et on s'arrête là.",
];

export function Apply() {
  return (
    <section id="appel" className="border-t border-line bg-paper-2 py-24 md:py-32">
      <div className="wrap grid gap-12 md:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
        <BlurFade inView direction="up">
          <Eyebrow step={8}>Ton appel</Eyebrow>
          <h2 className="display-section mt-4">Réserve ton appel.</h2>
          <p className="lead mt-5 max-w-[30em] text-ink-2 md:mt-6">
            Tu vends tes services à des entreprises, que tu sois indépendant, en cabinet ou à la tête d'une équipe ? Alors
            on regarde ensemble ce qu'on peut aller chercher sur ton marché.
          </p>
        </BlurFade>

        <BlurFade inView direction="up" delay={0.08}>
          <div className="relative rounded-[28px] bg-card p-6 shadow-float ring-1 ring-line sm:p-8 md:p-10">
            <h3 className="font-display text-[1.45rem] leading-tight font-bold tracking-[-0.025em] md:text-[1.6rem]">Pendant l'appel</h3>
            <ul className="mt-5 grid gap-3.5 md:mt-6">
              {CALL.map((d) => (
                <li key={d} className="flex items-start gap-3 text-[1rem] leading-snug md:text-[1.04rem]">
                  <CheckBadge className="mt-px shrink-0" />
                  <span className="text-pretty">{d}</span>
                </li>
              ))}
            </ul>
            <a
              href={SITE.bookingLink}
              target="_blank"
              rel="noopener"
              className="mt-8 inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-ink px-7 text-[1.02rem] font-semibold text-paper transition-colors hover:bg-ink/85 sm:w-auto"
            >
              Choisir mon créneau <Icon.Arrow />
            </a>
            <p className="mt-3 text-[0.9rem] text-ink-3">Le calendrier s'ouvre dans un nouvel onglet.</p>
            <BorderBeam size={240} duration={14} colorFrom="#FF6600" colorTo="#FFC7A1" borderWidth={1.5} delay={4} />
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

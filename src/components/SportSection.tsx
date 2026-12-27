import React from 'react';
import { Trophy, Instagram, ExternalLink } from 'lucide-react';

const SPORT_JOURNEY = [
  {
    club: 'Association Moustakbal Ajyal Houara',
    categories: 'mini et minime',
  },
  {
    club: 'Amjad Houara',
    categories: 'cadet et junior',
  },
  {
    club: 'Fath Houari',
    categories: 'junior',
  },
];

export const SportSection: React.FC = () => {
  return (
    <section
      id="sport"
      className="scroll-mt-16 py-16 md:py-24 border-t border-[#E8E1D8] dark:border-[#2A231F]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          {/* Text & Compact Timeline */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#9C7F70] dark:text-[#B79D8E]">
              <Trophy className="h-4 w-4 shrink-0" />
              <span>Activité sportive</span>
            </div>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1D1815] sm:text-3xl dark:text-[#FAF8F5]">
              Sport
            </h2>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#695043] dark:text-[#C2B3A1]">
              Ancien joueur en ligue du Souss. Je joue actuellement pour mon université, Ibn Zohr.
            </p>

            {/* Small Timeline: Mon parcours */}
            <div className="mt-7">
              <h3 className="text-sm font-bold text-[#1D1815] dark:text-[#FAF8F5]">
                Mon parcours
              </h3>

              <ol className="relative mt-4 space-y-4 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-[#E8E1D8] dark:before:bg-[#332B25]">
                {SPORT_JOURNEY.map((step, index) => (
                  <li key={index} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-6 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#F8F5F1] bg-[#9C7F70] dark:border-[#151210]"
                    />
                    <div className="rounded-xl border border-[#E8E1D8] bg-white px-4 py-3 text-xs sm:text-sm dark:border-[#2A231F] dark:bg-[#1C1613]">
                      <span className="font-semibold text-[#1D1815] dark:text-[#FAF8F5]">
                        {step.club}
                      </span>
                      <span className="text-[#836758] dark:text-[#A89582]"> : </span>
                      <span className="text-[#695043] dark:text-[#C2B3A1]">
                        {step.categories}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Separate Activity: Club Sportif Instagram */}
            <div className="mt-7 border-t border-[#E8E1D8] pt-6 dark:border-[#2A231F]">
              <div className="flex flex-col gap-4 rounded-xl border border-[#E8E1D8] bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#2A231F] dark:bg-[#1C1613]">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FAF8F5] text-[#9C7F70] dark:bg-[#251E1A] dark:text-[#B79D8E]">
                    <Instagram className="h-4 w-4" />
                  </div>
                  <p className="text-xs sm:text-sm font-medium leading-relaxed text-[#1D1815] dark:text-[#FAF8F5] self-center">
                    Responsable de la page Instagram du club sportif de l'EST Agadir.
                  </p>
                </div>

                <a
                  href="https://www.instagram.com/club_sportif_esta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg bg-[#9C7F70] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#836758] whitespace-nowrap shrink-0"
                >
                  <span>Voir la page</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* Small Sport License Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="w-full max-w-[300px] rounded-2xl border border-[#E8E1D8] bg-white p-2.5 shadow-xs dark:border-[#2A231F] dark:bg-[#1C1613]">
              <div className="overflow-hidden rounded-xl bg-[#FAF8F5] dark:bg-[#251E1A]">
                <img
                  src="/carte_sport_masquee.jpg"
                  alt="Licence joueur universitaire de Jaafar Moustaghfir - Université Ibn Zohr, saison 2026/2027"
                  referrerPolicy="no-referrer"
                  className="h-auto w-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = 'none';
                    if (target.parentElement) {
                      target.parentElement.innerHTML = `
                        <div class="flex aspect-[16/10] w-full items-center justify-center p-4 text-center text-xs text-[#836758] dark:text-[#A89582]">
                          Licence joueur LSU-UIZ (2026/2027)
                        </div>
                      `;
                    }
                  }}
                />
              </div>
              <figcaption className="mt-2 px-1 text-center text-[11px] text-[#836758] dark:text-[#A89582]">
                Licence joueur · Saison 2026/2027 · LSU-UIZ
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

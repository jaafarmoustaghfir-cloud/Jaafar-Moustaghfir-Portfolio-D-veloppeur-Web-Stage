import React from 'react';
import { Download, FileText } from 'lucide-react';

export const InternshipSection: React.FC = () => {
  return (
    <section
      id="stage"
      className="scroll-mt-16 py-16 md:py-24 border-t border-[#E8E1D8] dark:border-[#2A231F] bg-[#FAF8F5]/40 dark:bg-[#181311]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E8E1D8] bg-white p-6 sm:p-8 md:p-10 shadow-xs dark:border-[#2A231F] dark:bg-[#1C1613]">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#9C7F70] dark:text-[#B79D8E]">
                <FileText className="h-4 w-4 shrink-0" />
                <span>Dossier officiel · EST Agadir</span>
              </div>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1D1815] sm:text-3xl dark:text-[#FAF8F5]">
                Stage de fin d'études
              </h2>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#695043] dark:text-[#C2B3A1]">
                Étudiant en 2e année, filière Conception et Développement des Logiciels à l'EST Agadir. Je recherche un stage de fin d'études de 8 semaines.
              </p>

              <p className="mt-3 text-xs text-[#836758] dark:text-[#A89582]">
                Demande de stage <span aria-hidden="true">·</span> Convention de stage <span aria-hidden="true">·</span> Fiche d'évaluation
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="https://drive.google.com/drive/u/0/home"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#9C7F70] px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#836758] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7F70]"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>Télécharger le dossier de stage (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

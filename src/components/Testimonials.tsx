import React, { useState } from 'react';
import { Quote, MessageCircle, Mail, X, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO, TESTIMONIALS } from '../data/portfolioData';

interface TestimonialsProps {
  onShowToast?: (msg: string) => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ onShowToast }) => {
  const [formOpen, setFormOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(TESTIMONIALS[0].projectTitle);
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const openForProject = (projectTitle: string) => {
    setSelectedProject(projectTitle);
    setFormOpen(true);
  };

  const buildReviewText = () => {
    const parts = [
      `Bonjour Jaafar, voici mon avis pour le projet "${selectedProject}" :`,
      message.trim() || '[Votre retour]',
      authorName.trim() ? `— ${authorName.trim()}${authorRole.trim() ? `, ${authorRole.trim()}` : ''}` : '',
    ].filter(Boolean);
    return parts.join('\n\n');
  };

  const handleCopyDraft = () => {
    navigator.clipboard.writeText(buildReviewText());
    setCopied(true);
    if (onShowToast) {
      onShowToast('Avis copié dans le presse-papier.');
    }
    setTimeout(() => setCopied(false), 2500);
  };

  const whatsappHref = `https://wa.me/${PERSONAL_INFO.phoneClean}?text=${encodeURIComponent(
    buildReviewText()
  )}`;

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    `Avis client – ${selectedProject}`
  )}&body=${encodeURIComponent(buildReviewText())}`;

  return (
    <section
      id="temoignages"
      className="scroll-mt-16 py-16 md:py-24 border-t border-[#E8E1D8] dark:border-[#2A231F] bg-[#FAF8F5]/40 dark:bg-[#181311]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9C7F70] uppercase dark:text-[#B79D8E]">
              Retours d'expérience
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1D1815] sm:text-3xl dark:text-[#FAF8F5]">
              Avis clients & Témoignages
            </h2>
            <p className="mt-3 text-sm text-[#695043] dark:text-[#C2B3A1]">
              Par souci de transparence, aucun faux avis n'est affiché. Chaque carte ci-dessous est prête à accueillir le retour authentique d'un client ou utilisateur.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#9C7F70] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#836758] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Partager un avis</span>
            </button>
          </div>
        </div>

        {/* 2x2 Testimonials Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                item.isPlaceholder
                  ? 'border-dashed border-[#D9CEBF] bg-white/80 dark:border-[#332B25] dark:bg-[#1C1613]/80'
                  : 'border-[#E8E1D8] bg-white dark:border-[#2A231F] dark:bg-[#1C1613]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#836758] dark:text-[#A89582]">
                    <span className="font-semibold text-[#1D1815] dark:text-[#FAF8F5]">
                      {item.projectTitle}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.projectSector}</span>
                  </div>
                  <Quote className="h-4 w-4 text-[#9C7F70] shrink-0" aria-hidden="true" />
                </div>

                <blockquote
                  className={`mt-4 text-sm leading-relaxed ${
                    item.isPlaceholder
                      ? 'italic text-[#836758] dark:text-[#A89582]'
                      : 'text-[#695043] dark:text-[#C2B3A1]'
                  }`}
                >
                  « {item.quote} »
                </blockquote>
              </div>

              <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#E8E1D8]/70 pt-4 dark:border-[#2A231F]">
                <div className="text-xs">
                  <p className="font-semibold text-[#1D1815] dark:text-[#FAF8F5]">
                    {item.authorName}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#836758] dark:text-[#A89582]">
                    {item.authorRole}
                  </p>
                </div>

                {item.isPlaceholder && (
                  <button
                    type="button"
                    onClick={() => openForProject(item.projectTitle)}
                    className="text-xs font-semibold text-[#9C7F70] hover:text-[#836758] dark:text-[#B79D8E] dark:hover:text-[#D9CEBF] whitespace-nowrap shrink-0"
                  >
                    Ajouter un retour
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal to submit a verified review via WhatsApp or Email */}
      {formOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1815]/80 p-4 backdrop-blur-xs"
          onClick={() => setFormOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-[#E8E1D8] bg-white p-6 shadow-xl dark:border-[#2A231F] dark:bg-[#1C1613]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E8E1D8] pb-3 dark:border-[#2A231F]">
              <div>
                <h3
                  id="review-modal-title"
                  className="text-base font-bold text-[#1D1815] dark:text-[#FAF8F5]"
                >
                  Partager un retour client
                </h3>
                <p className="text-xs text-[#836758] dark:text-[#A89582]">
                  Envoyez votre avis directement pour publication après validation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Fermer la fenêtre d'avis"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#1D1815] hover:bg-[#FAF8F5] dark:text-[#FAF8F5] dark:hover:bg-[#251E1A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="review-project"
                  className="block text-xs font-semibold text-[#1D1815] dark:text-[#FAF8F5]"
                >
                  Projet concerné
                </label>
                <select
                  id="review-project"
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#E8E1D8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#1D1815] focus:border-[#9C7F70] focus:bg-white focus:outline-hidden dark:border-[#332B25] dark:bg-[#221B17] dark:text-[#FAF8F5]"
                >
                  {TESTIMONIALS.map((t) => (
                    <option key={t.id} value={t.projectTitle}>
                      {t.projectTitle}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-xs font-semibold text-[#1D1815] dark:text-[#FAF8F5]"
                  >
                    Nom & Prénom
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Ex. Votre nom"
                    className="mt-1.5 w-full rounded-lg border border-[#E8E1D8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#1D1815] placeholder-[#836758]/60 focus:border-[#9C7F70] focus:bg-white focus:outline-hidden dark:border-[#332B25] dark:bg-[#221B17] dark:text-[#FAF8F5]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-role"
                    className="block text-xs font-semibold text-[#1D1815] dark:text-[#FAF8F5]"
                  >
                    Rôle / Structure
                  </label>
                  <input
                    id="review-role"
                    type="text"
                    value={authorRole}
                    onChange={(e) => setAuthorRole(e.target.value)}
                    placeholder="Ex. Gérant, Étudiant..."
                    className="mt-1.5 w-full rounded-lg border border-[#E8E1D8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#1D1815] placeholder-[#836758]/60 focus:border-[#9C7F70] focus:bg-white focus:outline-hidden dark:border-[#332B25] dark:bg-[#221B17] dark:text-[#FAF8F5]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-message"
                  className="block text-xs font-semibold text-[#1D1815] dark:text-[#FAF8F5]"
                >
                  Votre avis sur le projet
                </label>
                <textarea
                  id="review-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Qu'avez-vous apprécié dans le résultat ou la collaboration ?"
                  className="mt-1.5 w-full rounded-lg border border-[#E8E1D8] bg-[#FAF8F5] px-3 py-2 text-xs text-[#1D1815] placeholder-[#836758]/60 focus:border-[#9C7F70] focus:bg-white focus:outline-hidden dark:border-[#332B25] dark:bg-[#221B17] dark:text-[#FAF8F5]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#9C7F70] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#836758]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Envoyer sur WhatsApp</span>
                </a>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E8E1D8] bg-white px-3.5 py-2.5 text-xs font-medium text-[#1D1815] hover:bg-[#FAF8F5] dark:border-[#332B25] dark:bg-[#221B17] dark:text-[#E8E1D8]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#9C7F70]" />
                  <span>Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  aria-label="Copier le texte de l'avis"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E8E1D8] bg-white text-[#695043] hover:bg-[#FAF8F5] dark:border-[#332B25] dark:bg-[#221B17] dark:text-[#C2B3A1]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

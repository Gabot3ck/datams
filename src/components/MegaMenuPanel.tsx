import { useState, useEffect, Fragment } from 'react';
import type { RefObject } from 'react';
import type { MegaSubcategory, MegaMiniLink } from './MegaMenu';

interface Props {
  panelRef: RefObject<HTMLDivElement | null>;
  panelTop: number;
  subcategories: MegaSubcategory[];
  activeTab: number;
  onTabChange: (i: number) => void;
  isClosing: boolean;
  lang: 'es' | 'en';
  pillarUrl?: string;
  categoryLabel?: string;
  miniLinks?: MegaMiniLink[];
  onClose: () => void;
}

const Icon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-10">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
  </svg>
);

export default function MegaMenuPanel({
  panelRef,
  panelTop,
  subcategories,
  activeTab,
  onTabChange,
  isClosing,
  lang,
  pillarUrl,
  categoryLabel,
  miniLinks,
  onClose,
}: Props) {
  const activeSub = subcategories[activeTab];

  const [hoveredItemImage, setHoveredItemImage] = useState<string | undefined>(undefined);

  useEffect(() => {
    setHoveredItemImage(undefined);
  }, [activeTab]);

  const displayedImage = hoveredItemImage ?? activeSub.image;

  return (
    <>
      {/* Backdrop debajo del panel */}
      <div
        className={`fixed inset-0 z-40 bg-black/30 ${isClosing ? 'animate-mega-close' : 'animate-fade-in'}`}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={panelRef}
        style={{ top: panelTop }}
        className={`fixed left-0 right-0 z-50 bg-white shadow-xl border-t border-gray-100 ${isClosing ? 'animate-mega-close' : 'animate-mega-open'}`}
      >
        <div className="container-custom py-6">
          {/* Tab bar — navegación por hover — + botón cerrar a la derecha */}
          <div className="flex items-start gap-4 border-b border-gray-100 mb-6">
          <div className="flex flex-1 gap-4 -mb-px overflow-x-auto no-scrollbar">
            {subcategories.map((sub, i) => (
              <button
                key={i}
                onMouseEnter={() => onTabChange(i)}
                className={`flex flex-col items-center gap-3 px-6 py-3 text-xs font-medium transition-colors whitespace-nowrap border-b-3 hover:cursor-pointer ${
                  activeTab === i
                    ? 'text-brand-light border-brand-light'
                    : 'text-neutral-grey border-transparent hover:text-brand-light'
                }`}
              >
                <Icon />
                {sub.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'es' ? 'Cerrar menú' : 'Close menu'}
            className="shrink-0 grid place-items-center size-11 rounded-full text-neutral-grey transition-colors hover:bg-gray-100 hover:text-brand hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-light"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor" className="size-6" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
          </div>

          {/* Items + imagen de la subcategoría */}
          <div className="flex gap-10">
            {/* Columna izquierda: items + footer link pegado al fondo */}
            <div key={activeTab} className="flex-1 flex flex-col min-h-[400px] animate-fade-in">
              {/* Grid de servicios */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 content-start py-1">
                {activeSub.items.map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    className="group flex items-start px-3 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                    onMouseEnter={() => setHoveredItemImage(item.image)}
                    onMouseLeave={() => setHoveredItemImage(undefined)}
                  >
                    <div className="min-w-0">
                      <span className="block text-sm font-semibold text-neutral-dark group-hover:text-brand-light transition-colors leading-snug">
                        {item.label}
                      </span>
                      {item.description && (
                        <span className="block text-xs text-neutral-grey mt-1 leading-relaxed">
                          {item.description}
                        </span>
                      )}
                    </div>
                  </a>
                ))}
              </div>

              {/* Footer del panel: pillar link + "ver todo" de la subcategoría activa */}
              {(pillarUrl || activeSub.allLink) && (
                <div className="mt-auto pt-4 border-t border-background-muted flex items-center gap-x-6 gap-y-2 flex-wrap">
                  {pillarUrl && (
                    <a
                      href={pillarUrl}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand-light hover:underline"
                    >
                      {lang === 'es'
                        ? `Ver todos los servicios de ${categoryLabel}`
                        : `See all services in ${categoryLabel}`}
                      <span aria-hidden="true">→</span>
                    </a>
                  )}
                  {activeSub.allLink && (
                    <a
                      href={activeSub.allLink.href}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand-light hover:underline"
                    >
                      {activeSub.allLink.label}
                      <span aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              )}

              {/* Footer del panel: mini-links de "Más Servicios" */}
              {miniLinks && miniLinks.length > 0 && (
                <div className="mt-auto pt-4 border-t border-background-muted flex items-center gap-4 flex-wrap">
                  {miniLinks.map((link, i) => (
                    <Fragment key={i}>
                      {i > 0 && <span className="text-neutral-grey" aria-hidden="true">·</span>}
                      <a href={link.href} className="text-sm font-semibold text-brand-light hover:underline">
                        {link.label}
                      </a>
                    </Fragment>
                  ))}
                </div>
              )}
            </div>

            {/* Imagen: del item hovereado si tiene, o de la subcategoría como fallback */}
            <div className="w-72 xl:w-80 shrink-0 self-stretch">
              {displayedImage ? (
                <img
                  key={displayedImage}
                  src={displayedImage}
                  alt=""
                  width={320}
                  height={400}
                  className="rounded-xl object-cover w-full h-full shadow-sm animate-fade-in"
                />
              ) : (
                <div className="w-full h-full rounded-xl bg-gray-50" />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

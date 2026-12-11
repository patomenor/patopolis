/**
 * Espaçamento e tipografia do site da pato menor, compartilhados pelos componentes.
 * As classes estão escritas por extenso para o Tailwind encontrá-las.
 */

/** Container de conteúdo: estreito no celular, até `max-w-7xl` no desktop. */
export const CONTAINER = 'mx-auto max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8';

/** Espaçamento vertical padrão de seção. */
export const SECTION = 'py-16 sm:py-20';

/** Escala tipográfica. */
export const TEXT = {
  /** Título principal da página (h1). */
  display: 'text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl',
  /** Título de seção (h2). */
  heading: 'text-3xl font-medium tracking-tight sm:text-4xl',
  /** Título de cartão (h3). */
  title: 'text-xl font-medium',
  /** Texto de apoio grande, abaixo de títulos. */
  lead: 'text-lg text-base-content/70 sm:text-xl',
  /** Corpo de texto secundário. */
  body: 'text-base text-base-content/70 sm:text-lg',
  /** Texto atenuado. */
  muted: 'text-base-content/70',
} as const;

/** Caixa de fundo suave (cartões, CTA, contato). */
export const SURFACE = 'rounded-box bg-base-200';

/** Borda sutil. */
export const OUTLINE = 'rounded-box border border-base-300';

/** Botão de ação no tamanho do site (px-5 py-3, texto base, peso médio). */
export const ACTION = 'btn btn-primary h-auto min-h-0 px-5 py-3 text-base font-medium';

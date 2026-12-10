/** Cores semânticas do daisyUI (seguem o tema ativo). */
export type Color =
  | 'neutral'
  | 'primary'
  | 'secondary'
  | 'accent'
  | 'info'
  | 'success'
  | 'warning'
  | 'error';

/** Tamanhos do daisyUI. */
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

/** Junta classes ignorando valores vazios. */
export const cx = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ');

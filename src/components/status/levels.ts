import type { IconName } from '../icon/Icon';

/** Nível de status de um serviço ou do sistema. */
export type StatusLevel = 'operational' | 'maintenance' | 'degraded' | 'partial' | 'major' | 'unknown';

export type StatusLevelStyle = {
  /** Rótulo padrão em português. */
  label: string;
  /** Cor do texto. */
  text: string;
  /** Cor sólida (ponto, barra). */
  solid: string;
  /** Fundo suave com borda, para caixas de destaque. */
  soft: string;
  /** Ícone do componente `Icon`. */
  icon: IconName;
  /** Gravidade, para comparar níveis. */
  rank: number;
};

// Classes escritas por extenso para o Tailwind enxergá-las.
export const STATUS_LEVELS: Record<StatusLevel, StatusLevelStyle> = {
  operational: { label: 'Operacional', text: 'text-success', solid: 'bg-success', soft: 'bg-success/10 border-success/30', icon: 'check', rank: 0 },
  maintenance: { label: 'Em manutenção', text: 'text-info', solid: 'bg-info', soft: 'bg-info/10 border-info/30', icon: 'tools', rank: 1 },
  degraded: { label: 'Instabilidade breve', text: 'text-warning', solid: 'bg-warning', soft: 'bg-warning/10 border-warning/30', icon: 'exclamation', rank: 2 },
  partial: { label: 'Indisponibilidade parcial', text: 'text-orange-600 dark:text-orange-400', solid: 'bg-orange-500', soft: 'bg-orange-500/10 border-orange-500/30', icon: 'exclamation', rank: 3 },
  major: { label: 'Fora do ar', text: 'text-error', solid: 'bg-error', soft: 'bg-error/10 border-error/30', icon: 'times', rank: 4 },
  unknown: { label: 'Desconhecido', text: 'text-base-content/60', solid: 'bg-base-content/30', soft: 'bg-base-200 border-base-300', icon: 'question', rank: -1 },
};

/** Nível mais grave de uma lista. */
export const worstLevel = (levels: Array<StatusLevel>): StatusLevel =>
  levels.reduce<StatusLevel>((a, b) => (STATUS_LEVELS[b].rank > STATUS_LEVELS[a].rank ? b : a), 'operational');

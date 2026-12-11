import React from 'react';
import { IconType } from 'react-icons';

/** Cores semânticas do daisyUI (seguem o tema ativo). */
type Color = 'neutral' | 'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'error';
/** Tamanhos do daisyUI. */
type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AnnouncementTopFixedProps {
    text: string;
    link: string;
    linkText: string;
    /** Cor do tema daisyUI. */
    color?: Color;
}
/**
 * Faixa de aviso no topo da página.
 */
declare const AnnouncementTopFixed: ({ text, link, linkText, color }: AnnouncementTopFixedProps) => React.JSX.Element;

interface AuthLoginProps {
    /** Título do formulário. */
    text: string;
    /** Exibe os botões de login social. */
    social?: boolean;
}
/**
 * Tela de login baseada em `card`, `fieldset` e `input` do daisyUI.
 */
declare const AuthLogin: ({ text, social }: AuthLoginProps) => React.JSX.Element;

interface AuthTicketProps {
    /** Título do formulário. */
    text: string;
}
/**
 * Formulário de consulta de chamado baseado em `card` e `fieldset` do daisyUI.
 */
declare const AuthTicket: ({ text }: AuthTicketProps) => React.JSX.Element;

declare const VARIANTS$1: {
    readonly solid: "";
    readonly soft: "btn-soft";
    readonly outline: "btn-outline";
    readonly dash: "btn-dash";
    readonly ghost: "btn-ghost";
    readonly link: "btn-link";
};
type ButtonVariant = keyof typeof VARIANTS$1;
interface ButtonStyleProps {
    /** Cor do tema daisyUI. Sem cor, usa o estilo padrão do `btn`. */
    color?: Color;
    /** Estilo visual. */
    variant?: ButtonVariant;
    /** Tamanho. */
    size?: Size;
    /** Ocupa toda a largura disponível. */
    block?: boolean;
}
/** Classes do `btn` do daisyUI; útil para estilizar links como botões. */
declare const buttonClassName: ({ color, variant, size, block }?: ButtonStyleProps) => string;
interface ButtonProps extends ButtonStyleProps, Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
    /** Texto do botão (ou use `children`). */
    label?: React.ReactNode;
}
/**
 * Botão baseado no `btn` do daisyUI.
 */
declare const Button: ({ label, children, color, variant, size, block, type, className, ...props }: ButtonProps) => React.JSX.Element;

/** Link de ação exibido como botão. */
type BannerAction = {
    label: React.ReactNode;
    href: string;
    color?: Color;
    variant?: ButtonVariant;
    /** Ícone exibido depois do texto. */
    icon?: React.ReactNode;
};
/** Fundo do banner. */
type BannerTone = 'base' | 'muted' | 'neutral' | 'primary' | 'gradient';

interface BannerBackgroundProps {
    title: React.ReactNode;
    description?: React.ReactNode;
    actions?: Array<BannerAction>;
    /** URL da imagem de fundo. */
    img: string;
    badge?: string;
    announcement?: string;
}
/**
 * Banner com imagem de fundo e sobreposição escura, baseado em `hero` e `hero-overlay` do daisyUI.
 */
declare const BannerBackground: ({ title, description, actions, img, badge, announcement }: BannerBackgroundProps) => React.JSX.Element;

interface BannerCtaProps {
    title: React.ReactNode;
    description?: React.ReactNode;
    actions?: Array<BannerAction>;
    tone?: BannerTone;
}
/**
 * Chamada compacta em caixa (para fim de página ou entre seções).
 */
declare const BannerCta: ({ title, description, actions, tone }: BannerCtaProps) => React.JSX.Element;

interface BannerHeroProps {
    title: React.ReactNode;
    description?: React.ReactNode;
    actions?: Array<BannerAction>;
    /** Etiqueta curta do anúncio (ex.: "Novo"). */
    badge?: string;
    /** Texto do anúncio acima do título. */
    announcement?: string;
    tone?: BannerTone;
    /** Alinhamento do conteúdo. */
    align?: 'center' | 'start';
}
/**
 * Banner principal de página, baseado no `hero` do daisyUI.
 */
declare const BannerHero: ({ title, description, actions, badge, announcement, tone, align, }: BannerHeroProps) => React.JSX.Element;

interface BannerNewsletterProps {
    title: React.ReactNode;
    description?: React.ReactNode;
    placeholder?: string;
    buttonText?: string;
    /** Texto pequeno abaixo do formulário (ex.: aviso de privacidade). */
    note?: React.ReactNode;
    badge?: string;
    announcement?: string;
    tone?: BannerTone;
    onSubmit?: (email: string) => void;
}
/**
 * Banner de inscrição em newsletter, baseado em `hero`, `input` e `join` do daisyUI.
 */
declare const BannerNewsletter: ({ title, description, placeholder, buttonText, note, badge, announcement, tone, onSubmit, }: BannerNewsletterProps) => React.JSX.Element;

interface BannerSplitProps {
    title: React.ReactNode;
    description?: React.ReactNode;
    actions?: Array<BannerAction>;
    /** URL da imagem. */
    img: string;
    imgAlt?: string;
    /** Lado da imagem em telas grandes. */
    imgPosition?: 'start' | 'end';
    badge?: string;
    announcement?: string;
    tone?: BannerTone;
}
/**
 * Banner com texto e imagem lado a lado, baseado no `hero` do daisyUI.
 */
declare const BannerSplit: ({ title, description, actions, img, imgAlt, imgPosition, badge, announcement, tone, }: BannerSplitProps) => React.JSX.Element;

/** Seção de links: título em negrito e lista de links abaixo. */
type LinkSection = {
    section: string;
    /** Valores exibidos como links. E-mails viram `mailto:` e endereços sem protocolo ganham `https://`. */
    items: Array<string>;
};

declare const RADIUS: {
    readonly none: "rounded-none";
    readonly box: "rounded-box";
    readonly full: "rounded-full";
};
type FooterLinks = {
    url: string;
    name: string;
};
interface CardProfileProps {
    /**
     * Separador entre os links do rodapé
     */
    separator?: string;
    /**
     * Ofusca e-mails (troca "@" por " [at] " e "." por " [dot] ") no texto exibido
     */
    maskEmail?: boolean;
    /**
     * URL da imagem de perfil
     */
    img: string;
    /**
     * Arredondamento da imagem
     */
    imgRadius?: keyof typeof RADIUS;
    /**
     * Texto de apresentação
     */
    bio: string;
    /**
     * Links do rodapé
     */
    footerLinks: Array<FooterLinks>;
    /**
     * Seções de links (e-mail, git, redes sociais...)
     */
    links: Array<LinkSection>;
}
/**
 * Cartão de perfil com bio, seções de links e rodapé
 */
declare const CardProfile: ({ separator, maskEmail, img, imgRadius, bio, links, footerLinks, }: CardProfileProps) => React.JSX.Element;

declare const COLUMNS: {
    readonly 2: "sm:grid-cols-2";
    readonly 3: "sm:grid-cols-3";
    readonly 4: "sm:grid-cols-2 lg:grid-cols-4";
};
interface CardLinkColumnsProps {
    /** Seções de links; cada uma vira uma coluna (item principal em negrito, links abaixo). */
    sections: Array<LinkSection>;
    /** Quantidade de colunas em telas maiores. Padrão: 3. No celular fica sempre 1 coluna. */
    columns?: keyof typeof COLUMNS;
    /** Título opcional acima das colunas. */
    title?: string;
    /** Ofusca e-mails no texto exibido (igual ao `CardProfile`). */
    maskEmail?: boolean;
    /** Exibe dentro de um `card` com sombra. Sem a flag, só as colunas. */
    card?: boolean;
}
/**
 * Colunas de links com a mesma formatação das seções do `CardProfile`.
 */
declare const CardLinkColumns: ({ sections, columns, title, maskEmail, card, }: CardLinkColumnsProps) => React.JSX.Element;

type ChatMessage = {
    author: string;
    text: React.ReactNode;
    /** Data/hora exibida ao lado do autor. */
    date?: string;
    /** Mensagem de quem está vendo (alinhada à direita). */
    own?: boolean;
};
interface ChatThreadProps {
    messages: Array<ChatMessage>;
}
/**
 * Conversa em balões, baseada no `chat` do daisyUI.
 */
declare const ChatThread: ({ messages }: ChatThreadProps) => React.JSX.Element;

type FeatureItem = {
    title: string;
    description: string;
    icon?: React.ReactNode;
};
interface FeatureGridProps {
    /** Imagem ao lado do título. */
    img?: string;
    title: string;
    description: string;
    items: Array<FeatureItem>;
}
/**
 * Grade de funcionalidades com título, descrição e lista de itens.
 */
declare const FeatureGrid: ({ img, title, description, items }: FeatureGridProps) => React.JSX.Element;

declare const icons: {
    sun: IconType;
    moon: IconType;
    monitor: IconType;
    duck: IconType;
    github: IconType;
    instagram: IconType;
    linkedin: IconType;
    mastodon: IconType;
    whatsapp: IconType;
    envelope: IconType;
    globe: IconType;
    check: IconType;
    tools: IconType;
    exclamation: IconType;
    times: IconType;
    question: IconType;
    'arrow-up': IconType;
    'arrow-left': IconType;
    rss: IconType;
};
type IconName = keyof typeof icons;
type IconProps = {
    name: IconName;
    className?: string;
    size?: number;
    [key: string]: any;
};
declare function Icon({ name, className, size, ...rest }: IconProps): React.JSX.Element | null;

/** Largura máxima do conteúdo do rodapé (acompanha o container da página). */
declare const FOOTER_WIDTHS: {
    /** Mesma largura do container do site (`max-w-7xl`). */
    readonly site: "max-w-2xl sm:px-6 lg:max-w-7xl lg:px-8";
    readonly sm: "max-w-screen-sm sm:px-6";
    readonly md: "max-w-screen-md";
    readonly lg: "max-w-screen-lg";
    readonly xl: "max-w-screen-xl";
};
type FooterWidth = keyof typeof FOOTER_WIDTHS;
type FooterLink = {
    label: string;
    href: string;
};
type FooterSocial = {
    /** Nome do ícone (ver componente `Icon`). */
    icon: IconName;
    href: string;
    /** Texto acessível do link. */
    label: string;
};

interface FooterProps {
    /** Nome exibido no copyright. */
    brand?: string;
    /** Ano do copyright. Padrão: ano atual. */
    year?: number;
    links?: Array<FooterLink>;
    socials?: Array<FooterSocial>;
    /** Centraliza tudo em uma coluna. */
    center?: boolean;
    /** Largura máxima do conteúdo. Padrão: `xl`. */
    width?: FooterWidth;
    /**
     * Limita o rodapé inteiro (inclusive a borda) à largura do conteúdo.
     * Sem a flag, a borda ocupa a tela toda e só o conteúdo interno é limitado.
     */
    contained?: boolean;
    /** Remove a borda superior. */
    borderless?: boolean;
    /** Texto depois do copyright (ex.: versão do build). */
    note?: React.ReactNode;
    /** Conteúdo extra no fim da linha (ex.: `ThemeSwitcher`). */
    extra?: React.ReactNode;
}
/**
 * Rodapé minimalista baseado no `footer` do daisyUI.
 */
declare const Footer: ({ brand, year, links, socials, center, width, contained, borderless, note, extra, }: FooterProps) => React.JSX.Element;

type FooterColumn = {
    title: string;
    links: Array<FooterLink>;
};
interface FooterColumnsProps {
    /** Logo da empresa (imagem, SVG ou ícone). Padrão: pato. */
    logo?: React.ReactNode;
    /** Nome da empresa. */
    brand?: string;
    /** Slogan abaixo do nome. */
    slogan?: string;
    /** Colunas de links (o layout foi pensado para 3). */
    columns: Array<FooterColumn>;
    /** Redes sociais exibidas como ícones na linha de baixo. */
    socials?: Array<FooterSocial>;
    /** Ano do copyright. Padrão: ano atual. */
    year?: number;
    /** Largura máxima do conteúdo. Padrão: `xl`. */
    width?: FooterWidth;
    /**
     * Limita o rodapé inteiro (inclusive a borda) à largura do conteúdo.
     * Sem a flag, a borda ocupa a tela toda e só o conteúdo interno é limitado.
     */
    contained?: boolean;
    /** Remove a borda superior. */
    borderless?: boolean;
    /** Conteúdo extra abaixo do slogan (ex.: `StatusIndicator`). */
    aside?: React.ReactNode;
    /** Fundo: suave (padrão) ou igual à página. */
    background?: 'muted' | 'base';
}
/**
 * Rodapé com marca, colunas de links e linha inferior com copyright e redes sociais.
 * Baseado no `footer` do daisyUI.
 */
declare const FooterColumns: ({ logo, brand, slogan, columns, socials, year, width, contained, borderless, aside, background, }: FooterColumnsProps) => React.JSX.Element;

declare const VARIANTS: {
    readonly solid: "";
    readonly soft: "badge-soft";
    readonly outline: "badge-outline";
    readonly dash: "badge-dash";
    readonly ghost: "badge-ghost";
};
interface MarkerProps {
    text: string;
    icon?: React.ReactNode;
    /** Cor do tema daisyUI. */
    color?: Color;
    /** Estilo visual. */
    variant?: keyof typeof VARIANTS;
    /** Tamanho. */
    size?: Size;
    className?: string;
}
/**
 * Marcador baseado no `badge` do daisyUI.
 */
declare const Marker: ({ text, icon, color, variant, size, className, }: MarkerProps) => React.JSX.Element;

type TagProps = Omit<MarkerProps, 'icon'>;
/**
 * `Marker` com ícone de hashtag.
 */
declare const Tag: (props: TagProps) => React.JSX.Element;

type User = {
    name: string;
};
type MenuLink = {
    label: string;
    href: string;
};
interface ClassicProps {
    /** Nome exibido à esquerda. */
    brand?: string;
    /** Links de navegação. */
    links?: Array<MenuLink>;
    /** Exibe a área de login (Log in / Sign up / Log out). */
    auth?: boolean;
    user?: User;
    onLogin?: () => void;
    onLogout?: () => void;
    onCreateAccount?: () => void;
}
/**
 * Barra de navegação baseada no `navbar` do daisyUI.
 */
declare const Classic: ({ brand, links, auth, user, onLogin, onLogout, onCreateAccount, }: ClassicProps) => React.JSX.Element;

interface BackLinkProps {
    href: string;
    label?: string;
}
/**
 * Link de voltar com seta. A seta fica alinhada com o texto da página.
 */
declare const BackLink: ({ href, label }: BackLinkProps) => React.JSX.Element;

interface PageShellProps {
    children: React.ReactNode;
    /** Exibe o menu `Classic` no topo. */
    menu?: boolean;
    /** Links do menu. */
    links?: Array<MenuLink>;
    /** Exibe login simulado no menu. */
    auth?: boolean;
    /** Rodapé da página. Padrão: `Footer` minimalista. */
    footer?: React.ReactNode;
}
/**
 * Estrutura comum das páginas: navbar `Classic` + conteúdo + `Footer`.
 */
declare const PageShell: ({ children, menu, links, auth, footer }: PageShellProps) => React.JSX.Element;

interface PostBodyProps {
    children: React.ReactNode;
    /** Usa fonte serifada (padrão: true). */
    serif?: boolean;
}
/**
 * Corpo de texto do post, com espaçamento entre parágrafos.
 */
declare const PostBody: ({ children, serif }: PostBodyProps) => React.JSX.Element;

type Post = {
    title: string;
    href: string;
    /** Data exibida acima do título (texto livre, ex.: "2022-04-04"). */
    date?: string;
    /** Resumo opcional abaixo do título. */
    excerpt?: string;
    tags?: Array<string>;
};
type PostCardProps = Post;
/**
 * Card de post para listagens: data, título com link, resumo e tags.
 */
declare const PostCard: ({ title, href, date, excerpt, tags }: PostCardProps) => React.JSX.Element;

interface PostHeaderProps {
    title: string;
    date?: string;
    subtitle?: string;
    /** Linha acima do título no lugar da data (ex.: "3 de mar. de 2026 • 4 min"). */
    meta?: React.ReactNode;
    /** Alinhamento. Padrão: centro. */
    align?: 'center' | 'start';
    /** Tamanho do título: `lg` (padrão) ou `md`, para leitura em coluna estreita. */
    size?: 'lg' | 'md';
}
/**
 * Cabeçalho de post: data, título e subtítulo.
 */
declare const PostHeader: ({ title, date, subtitle, meta, align, size }: PostHeaderProps) => React.JSX.Element;

interface PostListProps {
    posts: Array<Post>;
    /** Texto exibido quando não há posts. */
    emptyText?: string;
}
/**
 * Lista vertical de `PostCard`.
 */
declare const PostList: ({ posts, emptyText }: PostListProps) => React.JSX.Element;

type SidebarItem = {
    title: string;
    icon: IconType;
    /** Contador exibido ao lado do item. */
    notifs?: number;
};
interface SidebarCollapsableProps {
    /** Título exibido no topo quando aberta. */
    title?: string;
    /** Subtítulo exibido no topo quando aberta. */
    subtitle?: string;
    items?: Array<SidebarItem>;
    /** Começa aberta. */
    defaultOpen?: boolean;
    onSelect?: (title: string) => void;
}
/**
 * Sidebar recolhível baseada no `menu` do daisyUI.
 */
declare const SidebarCollapsable: ({ title, subtitle, items, defaultOpen, onSelect, }: SidebarCollapsableProps) => React.JSX.Element;

type SidebarIconItem = {
    label: string;
    icon: IconType;
};
interface SidebarIconProps {
    items?: Array<SidebarIconItem>;
    onSelect?: (index: number) => void;
}
/**
 * Sidebar só com ícones, baseada em `menu` e `tooltip` do daisyUI.
 */
declare const SidebarIcon: ({ items, onSelect }: SidebarIconProps) => React.JSX.Element;

interface TicketHeaderProps {
    title: string;
    /** Texto do status (ex.: "Em andamento"). */
    status?: string;
    /** Cor do status. */
    statusColor?: Color;
}
/**
 * Título de chamado com status à direita.
 */
declare const TicketHeader: ({ title, status, statusColor }: TicketHeaderProps) => React.JSX.Element;

interface TypographDividerProps {
    /** Texto exibido no meio da linha. Sem texto, renderiza só a linha. */
    text?: string;
    /** Divide na vertical (para uso em layouts flex lado a lado). */
    vertical?: boolean;
    className?: string;
}
/**
 * Divisor baseado no `divider` do daisyUI.
 */
declare const TypographDivider: ({ text, vertical, className }: TypographDividerProps) => React.JSX.Element;

/**
 * Espaçamento e tipografia do site da pato menor, compartilhados pelos componentes.
 * As classes estão escritas por extenso para o Tailwind encontrá-las.
 */
/** Container de conteúdo: estreito no celular, até `max-w-7xl` no desktop. */
declare const CONTAINER = "mx-auto max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8";
/** Espaçamento vertical padrão de seção. */
declare const SECTION = "py-16 sm:py-20";
/** Escala tipográfica. */
declare const TEXT: {
    /** Título principal da página (h1). */
    readonly display: "text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl";
    /** Título de seção (h2). */
    readonly heading: "text-3xl font-medium tracking-tight sm:text-4xl";
    /** Título de cartão (h3). */
    readonly title: "text-xl font-medium";
    /** Texto de apoio grande, abaixo de títulos. */
    readonly lead: "text-lg text-base-content/70 sm:text-xl";
    /** Corpo de texto secundário. */
    readonly body: "text-base text-base-content/70 sm:text-lg";
    /** Texto atenuado. */
    readonly muted: "text-base-content/70";
};
/** Caixa de fundo suave (cartões, CTA, contato). */
declare const SURFACE = "rounded-box bg-base-200";
/** Borda sutil. */
declare const OUTLINE = "rounded-box border border-base-300";
/** Botão de ação no tamanho do site (px-5 py-3, texto base, peso médio). */
declare const ACTION = "btn btn-primary h-auto min-h-0 px-5 py-3 text-base font-medium";

interface ContainerProps {
    children: React.ReactNode;
    /** Largura máxima: `site` (padrão, até max-w-7xl), `md` ou `sm` (leitura). */
    size?: 'site' | 'md' | 'sm';
    className?: string;
}
/** Container de conteúdo com as margens do site. */
declare const Container: ({ children, size, className }: ContainerProps) => React.JSX.Element;
interface SectionProps extends ContainerProps {
    id?: string;
    /** Classes extras no `<section>`. */
    sectionClassName?: string;
}
/** Seção com o espaçamento vertical do site (`py-16 sm:py-20`) e container. */
declare const Section: ({ children, id, size, className, sectionClassName }: SectionProps) => React.JSX.Element;

interface SectionHeaderProps {
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    /** `h1` para o topo da página, `h2` para seções. */
    as?: 'h1' | 'h2';
    align?: 'start' | 'center';
    className?: string;
}
/** Título e subtítulo de seção na tipografia do site. */
declare const SectionHeader: ({ title, subtitle, as, align, className }: SectionHeaderProps) => React.JSX.Element;

/** Conteúdo vindo de configuração pode ter HTML simples (links, ênfase). */
type RichText = string | React.ReactNode;
/** Renderiza texto que pode conter HTML (strings) ou nós React. */
declare const Html: ({ value, as: Tag, className, }: {
    value: RichText;
    as?: "span" | "p" | "div";
    className?: string;
}) => React.JSX.Element;

/**
 * Script do tema (claro, escuro ou do sistema) para páginas renderizadas no servidor.
 *
 * - aplica o tema salvo antes da pintura (coloque no `<head>`);
 * - qualquer elemento com `data-set-theme="light|dark|system|toggle"` troca o tema ao clicar.
 *
 * Sem tema salvo, o daisyUI segue o `prefers-color-scheme` do sistema.
 *
 * Astro: `<script is:inline set:html={THEME_SCRIPT} />`
 */
declare const THEME_SCRIPT = "(function () {\n  var KEY = 'theme';\n  var root = document.documentElement;\n  function apply(theme) {\n    if (theme === 'light' || theme === 'dark') root.setAttribute('data-theme', theme);\n    else root.removeAttribute('data-theme');\n  }\n  try { apply(localStorage.getItem(KEY)); } catch (e) {}\n  document.addEventListener('click', function (event) {\n    var target = event.target && event.target.closest ? event.target.closest('[data-set-theme]') : null;\n    if (!target) return;\n    var theme = target.getAttribute('data-set-theme');\n    if (theme === 'toggle') {\n      var current = root.getAttribute('data-theme') ||\n        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');\n      theme = current === 'dark' ? 'light' : 'dark';\n    }\n    try {\n      if (theme === 'system') localStorage.removeItem(KEY);\n      else localStorage.setItem(KEY, theme);\n    } catch (e) {}\n    apply(theme);\n  });\n})();";

interface ThemeToggleProps {
    /** Texto acessível. */
    label?: string;
    className?: string;
}
/**
 * Botão que alterna entre claro e escuro. Funciona sem hidratação:
 * depende do `THEME_SCRIPT` carregado na página.
 */
declare const ThemeToggle: ({ label, className }: ThemeToggleProps) => React.JSX.Element;
interface ThemeSwitcherProps {
    labels?: {
        light: string;
        dark: string;
        system: string;
    };
    className?: string;
}
/** Três botões: claro, escuro e sistema. Também depende do `THEME_SCRIPT`. */
declare const ThemeSwitcher: ({ labels, className, }: ThemeSwitcherProps) => React.JSX.Element;

type Photo = {
    url: string;
    alt?: string;
    /** Crédito da foto (aceita HTML). */
    credit?: RichText;
    width?: number;
    height?: number;
};
interface BannerPhotoProps {
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    photo: Photo;
}
/** Topo da página com título grande, subtítulo e foto larga com crédito. */
declare const BannerPhoto: ({ title, subtitle, photo }: BannerPhotoProps) => React.JSX.Element;
/** Foto com legenda de crédito. */
declare const PhotoFigure: ({ photo, className, figureClassName, width, height, }: {
    photo: Photo;
    className?: string;
    figureClassName?: string;
    width?: number;
    height?: number;
}) => React.JSX.Element;

interface BannerHeadingProps {
    title: React.ReactNode;
    subtitle?: React.ReactNode;
}
/** Topo de página interna: título grande centralizado e subtítulo. */
declare const BannerHeading: ({ title, subtitle }: BannerHeadingProps) => React.JSX.Element;

type LinkAction = {
    label: React.ReactNode;
    href: string;
    target?: string;
};
interface BannerBoxProps {
    title: React.ReactNode;
    /** Texto de apoio (aceita HTML). */
    subtitle?: RichText;
    action?: LinkAction;
}
/** Chamada para ação centralizada em caixa de fundo suave. */
declare const BannerBox: ({ title, subtitle, action }: BannerBoxProps) => React.JSX.Element;

interface ContentSplitProps {
    title: React.ReactNode;
    /** Texto (aceita HTML). */
    text: RichText;
    action?: LinkAction;
}
/** Título à esquerda e texto com ação ocupando duas colunas à direita. */
declare const ContentSplit: ({ title, text, action }: ContentSplitProps) => React.JSX.Element;

type AccordionItem = {
    /** Pergunta ou título (aceita HTML). */
    name: RichText;
    /** Resposta (aceita HTML). */
    description: RichText;
    /** Etiqueta opcional ao lado do título. */
    type?: string;
};
interface AccordionListProps {
    title: React.ReactNode;
    items: Array<AccordionItem>;
    /** Nome do grupo: só um item aberto por vez. */
    group?: string;
}
/**
 * Lista sanfonada (perguntas frequentes) com título à esquerda.
 * Usa `<details>` + `collapse` do daisyUI: funciona sem JavaScript.
 */
declare const AccordionList: ({ title, items, group }: AccordionListProps) => React.JSX.Element;

type CardGridItem = {
    name: React.ReactNode;
    /** Descrição (aceita HTML). */
    description: RichText;
    /** Link opcional ("ver mais"). */
    url?: string;
};
interface CardGridProps {
    title: React.ReactNode;
    items: Array<CardGridItem>;
    /** Texto do link dos cartões. */
    linkLabel?: string;
}
/** Grade de cartões em três colunas (serviços, produtos). */
declare const CardGrid: ({ title, items, linkLabel }: CardGridProps) => React.JSX.Element;

type CardColumnsItem = {
    name: React.ReactNode;
    /** Descrição (aceita HTML). */
    description: RichText;
};
interface CardColumnsProps {
    title: React.ReactNode;
    /** Duas colunas de cartões; a segunda fica deslocada para baixo no desktop. */
    columns: Array<Array<CardColumnsItem>>;
}
/** Cartões em duas colunas escalonadas (valores, perguntas). */
declare const CardColumns: ({ title, columns }: CardColumnsProps) => React.JSX.Element;

type TeamMember = {
    name: string;
    role: string;
    image: string;
};
interface TeamGridProps {
    title?: React.ReactNode;
    items: Array<TeamMember>;
}
/** Grade de pessoas com foto, nome e função. */
declare const TeamGrid: ({ title, items }: TeamGridProps) => React.JSX.Element;

type ContactItem = {
    icon: IconName;
    /** Rótulo acessível (ex.: "Telefone"). */
    label: string;
    value: React.ReactNode;
    href?: string;
};
interface ContactCardsProps {
    items: Array<ContactItem>;
}
/** Cartões de contato com ícone e valor (telefone, email, site). */
declare const ContactCards: ({ items }: ContactCardsProps) => React.JSX.Element;
/** Monta os cartões de telefone (WhatsApp), email e site a partir de textos simples. */
declare const contactItems: ({ phone, email, address }: {
    phone?: string;
    email?: string;
    address?: string;
}) => ContactItem[];

type FormField = {
    name: string;
    /** Rótulo acessível (fica oculto, o placeholder é o texto visível). */
    label: string;
    type?: 'text' | 'email' | 'tel' | 'textarea' | 'select';
    placeholder?: string;
    autoComplete?: string;
    required?: boolean;
    rows?: number;
    /** Opções do `select`. */
    options?: Array<{
        value: string;
        label: string;
    }>;
};
interface FormSplitProps {
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    /** Observação em itálico abaixo do subtítulo. */
    note?: React.ReactNode;
    action: string;
    method?: 'POST' | 'GET';
    fields: Array<FormField>;
    submitLabel?: string;
    /** Fundo dos campos: igual à página (`base`) ou suave (`muted`). */
    fieldTone?: 'base' | 'muted';
}
/** Formulário com texto à esquerda e campos à direita (contato, suporte). */
declare const FormSplit: ({ title, subtitle, note, action, method, fields, submitLabel, fieldTone, }: FormSplitProps) => React.JSX.Element;

type Stat = {
    name: string;
    value: string;
};
interface MediaSplitProps {
    title: React.ReactNode;
    /** Texto (aceita HTML, ex.: vários `<p>`). */
    text: RichText;
    photo: Photo;
    /** Números de destaque abaixo do texto. */
    stats?: Array<Stat>;
}
/** Foto retrato à esquerda e texto à direita (missão, história). */
declare const MediaSplit: ({ title, text, photo, stats }: MediaSplitProps) => React.JSX.Element;

type PricingPlan = {
    name: string;
    price: string;
    periodicity?: string;
    description?: string;
    features: Array<string>;
    /** Destaca o plano com fundo suave. */
    isFlagged?: boolean;
    action?: {
        label: string;
        href: string;
    };
};
interface PricingTableProps {
    items: Array<PricingPlan>;
}
/** Tabela de planos em três colunas. */
declare const PricingTable: ({ items }: PricingTableProps) => React.JSX.Element;

type Testimonial = {
    name: string;
    description?: string;
    image?: string;
    message: string;
};
interface TestimonialsProps {
    title: React.ReactNode;
    items: Array<Testimonial>;
    /** Estrelas acima de cada depoimento. */
    stars?: number;
}
/** Depoimentos em três colunas separadas por linhas. */
declare const Testimonials: ({ title, items, stars }: TestimonialsProps) => React.JSX.Element;

/** Ícones disponíveis para as tecnologias (nome do componente do react-icons). */
declare const TECH_ICONS: {
    FaUbuntu: IconType;
    FaCloudflare: IconType;
    FaLinux: IconType;
    FaAws: IconType;
    FaPython: IconType;
    FaGitAlt: IconType;
    FaDocker: IconType;
    FaGithub: IconType;
    FaGitlab: IconType;
    FaFly: IconType;
    DiGo: IconType;
    DiHeroku: IconType;
    DiDebian: IconType;
    DiCssTricks: IconType;
    SiGithubactions: IconType;
    SiKubernetes: IconType;
    SiCircleci: IconType;
    SiAnsible: IconType;
    SiHelm: IconType;
    SiSqlite: IconType;
    SiBitwarden: IconType;
    SiVault: IconType;
    SiOpentofu: IconType;
    SiDeno: IconType;
    TbBrandTerraform: IconType;
    BiLogoPostgresql: IconType;
    BiInfinite: IconType;
};
type TechIconKey = keyof typeof TECH_ICONS;
type Tech = {
    name: string;
    /** Id da categoria. */
    cat: string;
    iconKey: TechIconKey | string;
};
type TechCategory = {
    id: string;
    label: string;
};
interface TechGridProps {
    techs: Array<Tech>;
    categories: Array<TechCategory>;
}
/**
 * Grade de tecnologias com filtro por categoria.
 * É interativa: em Astro, use com `client:visible`.
 */
declare const TechGrid: ({ techs, categories }: TechGridProps) => React.JSX.Element;
interface TechSectionProps extends TechGridProps {
    title: React.ReactNode;
    text?: React.ReactNode;
}
/** Seção com texto à esquerda e a grade de tecnologias à direita. Use com `client:visible`. */
declare const TechSection: ({ title, text, techs, categories }: TechSectionProps) => React.JSX.Element;

type SiteNavItem = {
    label: string;
    /** Link direto. */
    href?: string;
    /** Submenu (abre em dropdown). */
    children?: Array<{
        label: string;
        href: string;
    }>;
};
interface SiteHeaderProps {
    /** Nome da marca. */
    brand: string;
    /** Destino da marca. Padrão: "/". */
    brandHref?: string;
    /** Logo. Padrão: pato. */
    logo?: React.ReactNode;
    items?: Array<SiteNavItem>;
    /** Botão de destaque à direita (ex.: "suporte"). */
    action?: {
        label: string;
        href: string;
        target?: string;
    };
    /** Exibe o botão de tema (depende do `THEME_SCRIPT`). */
    themeToggle?: boolean;
    /** Texto do botão do menu no celular. */
    menuLabel?: string;
}
/**
 * Cabeçalho do site: marca, navegação com submenus, botão de tema e ação.
 * Os submenus usam o `dropdown` do daisyUI por foco: funcionam sem JavaScript.
 */
declare const SiteHeader: ({ brand, brandHref, logo, items, action, themeToggle, menuLabel, }: SiteHeaderProps) => React.JSX.Element;

interface InlineMenuProps {
    brand: string;
    brandHref?: string;
    links?: Array<MenuLink>;
    /** Separador entre os links. */
    separator?: string;
    className?: string;
}
/** Topo minimalista: marca à esquerda e links separados por "/" à direita. */
declare const InlineMenu: ({ brand, brandHref, links, separator, className }: InlineMenuProps) => React.JSX.Element;

type NavGroup = {
    label: string;
    links: Array<{
        label: string;
        href: string;
        id?: string;
    }>;
};
interface NavGroupsProps {
    title: string;
    groups: Array<NavGroup>;
    /** `id` ou `href` da página atual. */
    current?: string;
    /** Mostra o campo de filtro (marca itens com `data-nav-item`/`data-nav-group` para um script filtrar). */
    filter?: boolean;
    filterPlaceholder?: string;
    /** `id` do campo de filtro. */
    filterId?: string;
    open?: boolean;
}
/**
 * Menu sanfonado com páginas agrupadas (ex.: wiki).
 * O filtro só marca os elementos; o script de filtragem fica no projeto.
 */
declare const NavGroups: ({ title, groups, current, filter, filterPlaceholder, filterId, open, }: NavGroupsProps) => React.JSX.Element;

/** Nível de status de um serviço ou do sistema. */
type StatusLevel = 'operational' | 'maintenance' | 'degraded' | 'partial' | 'major' | 'unknown';
type StatusLevelStyle = {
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
declare const STATUS_LEVELS: Record<StatusLevel, StatusLevelStyle>;
/** Nível mais grave de uma lista. */
declare const worstLevel: (levels: Array<StatusLevel>) => StatusLevel;

interface StatusBadgeProps {
    level: StatusLevel;
    /** Texto. Padrão: rótulo do nível. */
    label?: React.ReactNode;
    className?: string;
}
/** Ponto colorido com o nome do status. */
declare const StatusBadge: ({ level, label, className }: StatusBadgeProps) => React.JSX.Element;
interface StatusIndicatorProps {
    level: StatusLevel;
    /** Texto. Padrão: rótulo do nível. */
    label?: React.ReactNode;
    /** Link para a página de status. */
    href?: string;
    className?: string;
}
/** Selo com contorno e ícone, para rodapés ("todos os sistemas operacionais"). */
declare const StatusIndicator: ({ level, label, href, className }: StatusIndicatorProps) => React.JSX.Element;

type UptimeDay = {
    level: StatusLevel;
    /** Dica ao passar o mouse (ex.: "3 de dezembro: sem incidentes"). */
    title?: string;
};
interface UptimeBarProps {
    days: Array<UptimeDay>;
    /** Texto central (ex.: "99,98% de disponibilidade"). */
    summary?: React.ReactNode;
    /** Texto à esquerda. Padrão: "N dias atrás". */
    startLabel?: React.ReactNode;
    /** Texto à direita. Padrão: "Hoje". */
    endLabel?: React.ReactNode;
    /** Descrição acessível do gráfico. */
    ariaLabel?: string;
}
/** Barra de histórico diário de disponibilidade. */
declare const UptimeBar: ({ days, summary, startLabel, endLabel, ariaLabel }: UptimeBarProps) => React.JSX.Element;

type StatusService = {
    name: string;
    level: StatusLevel;
    /** Histórico; sem ele, só o nome e o status. */
    uptime?: UptimeBarProps;
};
/** Linha de um serviço: nome, status e histórico. */
declare const StatusServiceRow: ({ name, level, uptime }: StatusService) => React.JSX.Element;
interface StatusServicesProps {
    title?: React.ReactNode;
    services: Array<StatusService>;
}
/** Lista de serviços em uma caixa com divisórias. */
declare const StatusServices: ({ title, services }: StatusServicesProps) => React.JSX.Element;

interface StatusOverallProps {
    level: StatusLevel;
    /** Título. Padrão: frase do nível. */
    title?: React.ReactNode;
    /** Linha de apoio (ex.: "Atualizado em 11 de dezembro de 2026 às 15:00"). */
    description?: React.ReactNode;
}
/** Caixa de destaque com o status geral do sistema. */
declare const StatusOverall: ({ level, title, description }: StatusOverallProps) => React.JSX.Element;

type IncidentUpdate = {
    /** Data/hora ISO, para o `<time>`. */
    datetime: string;
    /** Hora formatada (ex.: "14:05"). */
    time: string;
    /** Estágio (ex.: "Investigando"). */
    stage: string;
    message: React.ReactNode;
};
type Incident = {
    id: string;
    title: string;
    /** Data formatada do início. */
    date: string;
    /** Estágio atual (ex.: "Resolvido"). */
    stage: string;
    resolved: boolean;
    /** Serviços afetados. */
    services?: Array<string>;
    /** Impacto informado. */
    impact?: StatusLevel | null;
    /** Atualizações, da mais recente para a mais antiga. */
    updates: Array<IncidentUpdate>;
    /** Link para a análise pós-incidente. */
    postmortem?: string | null;
};
interface IncidentCardProps {
    incident: Incident;
    defaultOpen?: boolean;
    postmortemLabel?: string;
}
/** Incidente sanfonado com linha do tempo de atualizações. Funciona sem JavaScript. */
declare const IncidentCard: ({ incident, defaultOpen, postmortemLabel }: IncidentCardProps) => React.JSX.Element;
interface IncidentHistoryProps {
    title: React.ReactNode;
    incidents: Array<Incident>;
    /** Link "ver todos". */
    moreHref?: string;
    moreLabel?: string;
    /** Texto quando não há incidentes. */
    empty?: React.ReactNode;
    /** Abre o primeiro incidente. */
    openFirst?: boolean;
}
/** Lista de incidentes com título e link opcional para o histórico completo. */
declare const IncidentHistory: ({ title, incidents, moreHref, moreLabel, empty, openFirst, }: IncidentHistoryProps) => React.JSX.Element;

interface PostLinkProps {
    title: string;
    href: string;
    /** Resumo abaixo do título. */
    summary?: string;
    tags?: Array<string>;
    /** Quantas tags mostrar antes do "…". */
    maxTags?: number;
}
/** Item de lista compacto: título com tags e resumo, todo clicável. */
declare const PostLink: ({ title, href, summary, tags, maxTags }: PostLinkProps) => React.JSX.Element;

interface BackToTopProps {
    label?: string;
    /** Âncora de destino. Padrão: topo da página. */
    href?: string;
    id?: string;
    className?: string;
}
/** Link de volta ao topo. Funciona sem JavaScript (âncora). */
declare const BackToTop: ({ label, href, id, className }: BackToTopProps) => React.JSX.Element;

interface SiteShellProps {
    children: React.ReactNode;
    /** Props do cabeçalho. */
    header: SiteHeaderProps;
    /** Colunas do rodapé. */
    footerColumns?: Array<FooterColumn>;
    footerSocials?: Array<FooterSocial>;
    /** Conteúdo extra no rodapé, abaixo da marca (ex.: `StatusIndicator`). */
    footerAside?: React.ReactNode;
    /** Troca o rodapé inteiro. */
    footer?: React.ReactNode;
}
/**
 * Estrutura das páginas do site: `SiteHeader` + conteúdo + `FooterColumns`.
 * Em Astro, o `<html>`/`<head>` ficam no layout e este componente vai no `<body>`.
 */
declare const SiteShell: ({ children, header, footerColumns, footerSocials, footerAside, footer }: SiteShellProps) => React.JSX.Element;

interface StatusShellProps {
    children: React.ReactNode;
    /** Nome exibido no topo. */
    brand: string;
    brandHref?: string;
    /** Texto à direita do topo. */
    tagline?: React.ReactNode;
    /** Nota no rodapé (fuso horário, origem dos dados). */
    note?: React.ReactNode;
}
/** Estrutura da página de status: topo enxuto, coluna central e nota de rodapé. */
declare const StatusShell: ({ children, brand, brandHref, tagline, note }: StatusShellProps) => React.JSX.Element;

interface BlogShellProps {
    children: React.ReactNode;
    /** Nome do blog. Com ele, aparece o menu do topo. */
    brand?: string;
    /** Links do menu do topo. */
    links?: Array<MenuLink>;
    socials?: Array<FooterSocial>;
    /** Texto depois do copyright. */
    footerNote?: React.ReactNode;
    /** Botões de tema no rodapé (dependem do `THEME_SCRIPT`). */
    themeSwitcher?: boolean;
}
/** Estrutura das páginas do blog: menu enxuto opcional, conteúdo em coluna estreita e rodapé. */
declare const BlogShell: ({ children, brand, links, socials, footerNote, themeSwitcher, }: BlogShellProps) => React.JSX.Element;

type ShowcaseItem = {
    /** Etiqueta acima do título (ex.: "websites"). */
    tag?: string;
    title: React.ReactNode;
    description: React.ReactNode;
    action?: {
        label: React.ReactNode;
        href: string;
    };
};
interface CardShowcaseProps {
    title?: React.ReactNode;
    items: Array<ShowcaseItem>;
}
/** Destaques centralizados em três colunas (cases, parceiros). */
declare const CardShowcase: ({ title, items }: CardShowcaseProps) => React.JSX.Element;

export { ACTION, type AccordionItem, AccordionList, type AccordionListProps, AnnouncementTopFixed, type AnnouncementTopFixedProps, AuthLogin, type AuthLoginProps, AuthTicket, type AuthTicketProps, BackLink, type BackLinkProps, BackToTop, type BackToTopProps, type BannerAction, BannerBackground, type BannerBackgroundProps, BannerBox, type BannerBoxProps, BannerCta, type BannerCtaProps, BannerHeading, type BannerHeadingProps, BannerHero, type BannerHeroProps, BannerNewsletter, type BannerNewsletterProps, BannerPhoto, type BannerPhotoProps, BannerSplit, type BannerSplitProps, type BannerTone, BlogShell, type BlogShellProps, Button, type ButtonProps, type ButtonStyleProps, type ButtonVariant, CONTAINER, CardColumns, type CardColumnsItem, type CardColumnsProps, CardGrid, type CardGridItem, type CardGridProps, CardLinkColumns, type CardLinkColumnsProps, CardProfile, type CardProfileProps, CardShowcase, type CardShowcaseProps, type ChatMessage, ChatThread, type ChatThreadProps, Classic, type ClassicProps, type Color, ContactCards, type ContactCardsProps, type ContactItem, Container, type ContainerProps, ContentSplit, type ContentSplitProps, FeatureGrid, type FeatureGridProps, type FeatureItem, Footer, type FooterColumn, FooterColumns, type FooterColumnsProps, type FooterLink, type FooterProps, type FooterSocial, type FooterWidth, type FormField, FormSplit, type FormSplitProps, Html, Icon, type IconName, type IconProps, type Incident, IncidentCard, type IncidentCardProps, IncidentHistory, type IncidentHistoryProps, type IncidentUpdate, InlineMenu, type InlineMenuProps, type LinkAction, type LinkSection, Marker, type MarkerProps, MediaSplit, type MediaSplitProps, type MenuLink, type NavGroup, NavGroups, type NavGroupsProps, OUTLINE, PageShell, type PageShellProps, type Photo, PhotoFigure, type Post, PostBody, type PostBodyProps, PostCard, type PostCardProps, PostHeader, type PostHeaderProps, PostLink, type PostLinkProps, PostList, type PostListProps, type PricingPlan, PricingTable, type PricingTableProps, type RichText, SECTION, STATUS_LEVELS, SURFACE, Section, SectionHeader, type SectionHeaderProps, type SectionProps, type ShowcaseItem, SidebarCollapsable, type SidebarCollapsableProps, SidebarIcon, type SidebarIconItem, type SidebarIconProps, type SidebarItem, SiteHeader, type SiteHeaderProps, type SiteNavItem, SiteShell, type SiteShellProps, type Size, type Stat, StatusBadge, type StatusBadgeProps, StatusIndicator, type StatusIndicatorProps, type StatusLevel, type StatusLevelStyle, StatusOverall, type StatusOverallProps, type StatusService, StatusServiceRow, StatusServices, type StatusServicesProps, StatusShell, type StatusShellProps, TECH_ICONS, TEXT, THEME_SCRIPT, Tag, type TagProps, TeamGrid, type TeamGridProps, type TeamMember, type Tech, type TechCategory, TechGrid, type TechGridProps, type TechIconKey, TechSection, type TechSectionProps, type Testimonial, Testimonials, type TestimonialsProps, ThemeSwitcher, type ThemeSwitcherProps, ThemeToggle, type ThemeToggleProps, TicketHeader, type TicketHeaderProps, TypographDivider, type TypographDividerProps, UptimeBar, type UptimeBarProps, type UptimeDay, buttonClassName, contactItems, worstLevel };

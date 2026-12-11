"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  ACTION: () => ACTION,
  AccordionList: () => AccordionList,
  AnnouncementTopFixed: () => AnnouncementTopFixed,
  AuthLogin: () => AuthLogin,
  AuthTicket: () => AuthTicket,
  BackLink: () => BackLink,
  BackToTop: () => BackToTop,
  BannerBackground: () => BannerBackground,
  BannerBox: () => BannerBox,
  BannerCta: () => BannerCta,
  BannerHeading: () => BannerHeading,
  BannerHero: () => BannerHero,
  BannerNewsletter: () => BannerNewsletter,
  BannerPhoto: () => BannerPhoto,
  BannerSplit: () => BannerSplit,
  BlogShell: () => BlogShell,
  Button: () => Button,
  CONTAINER: () => CONTAINER,
  CardColumns: () => CardColumns,
  CardGrid: () => CardGrid,
  CardLinkColumns: () => CardLinkColumns,
  CardProfile: () => CardProfile,
  CardShowcase: () => CardShowcase,
  ChatThread: () => ChatThread,
  Classic: () => Classic,
  ContactCards: () => ContactCards,
  Container: () => Container,
  ContentSplit: () => ContentSplit,
  FeatureGrid: () => FeatureGrid,
  Footer: () => Footer,
  FooterColumns: () => FooterColumns,
  FormSplit: () => FormSplit,
  Html: () => Html,
  Icon: () => Icon,
  IncidentCard: () => IncidentCard,
  IncidentHistory: () => IncidentHistory,
  InlineMenu: () => InlineMenu,
  Marker: () => Marker,
  MediaSplit: () => MediaSplit,
  NavGroups: () => NavGroups,
  OUTLINE: () => OUTLINE,
  PageShell: () => PageShell,
  PhotoFigure: () => PhotoFigure,
  PostBody: () => PostBody,
  PostCard: () => PostCard,
  PostHeader: () => PostHeader,
  PostLink: () => PostLink,
  PostList: () => PostList,
  PricingTable: () => PricingTable,
  SECTION: () => SECTION,
  STATUS_LEVELS: () => STATUS_LEVELS,
  SURFACE: () => SURFACE,
  Section: () => Section,
  SectionHeader: () => SectionHeader,
  SidebarCollapsable: () => SidebarCollapsable,
  SidebarIcon: () => SidebarIcon,
  SiteHeader: () => SiteHeader,
  SiteShell: () => SiteShell,
  StatusBadge: () => StatusBadge,
  StatusIndicator: () => StatusIndicator,
  StatusOverall: () => StatusOverall,
  StatusServiceRow: () => StatusServiceRow,
  StatusServices: () => StatusServices,
  StatusShell: () => StatusShell,
  TECH_ICONS: () => TECH_ICONS,
  TEXT: () => TEXT,
  THEME_SCRIPT: () => THEME_SCRIPT,
  Tag: () => Tag,
  TeamGrid: () => TeamGrid,
  TechGrid: () => TechGrid,
  TechSection: () => TechSection,
  Testimonials: () => Testimonials,
  ThemeSwitcher: () => ThemeSwitcher,
  ThemeToggle: () => ThemeToggle,
  TicketHeader: () => TicketHeader,
  TypographDivider: () => TypographDivider,
  UptimeBar: () => UptimeBar,
  buttonClassName: () => buttonClassName,
  contactItems: () => contactItems,
  worstLevel: () => worstLevel
});
module.exports = __toCommonJS(index_exports);

// src/components/types.ts
var cx = (...classes) => classes.filter(Boolean).join(" ");

// src/components/announcement/AnnouncementTopFixed.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var COLORS = {
  neutral: "bg-neutral text-neutral-content",
  primary: "bg-primary text-primary-content",
  secondary: "bg-secondary text-secondary-content",
  accent: "bg-accent text-accent-content",
  info: "bg-info text-info-content",
  success: "bg-success text-success-content",
  warning: "bg-warning text-warning-content",
  error: "bg-error text-error-content"
};
var AnnouncementTopFixed = ({ text, link, linkText, color = "neutral" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("px-4 py-3 text-center text-sm font-medium", COLORS[color]), children: [
  text,
  " ",
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: link, className: "link", children: linkText })
] });

// src/components/auth/AuthLogin.tsx
var import_fa = require("react-icons/fa");

// src/components/form/Button.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var COLORS2 = {
  neutral: "btn-neutral",
  primary: "btn-primary",
  secondary: "btn-secondary",
  accent: "btn-accent",
  info: "btn-info",
  success: "btn-success",
  warning: "btn-warning",
  error: "btn-error"
};
var VARIANTS = {
  solid: "",
  soft: "btn-soft",
  outline: "btn-outline",
  dash: "btn-dash",
  ghost: "btn-ghost",
  link: "btn-link"
};
var SIZES = {
  xs: "btn-xs",
  sm: "btn-sm",
  md: "",
  lg: "btn-lg",
  xl: "btn-xl"
};
var buttonClassName = ({ color, variant = "solid", size = "md", block = false } = {}) => cx("btn", color && COLORS2[color], VARIANTS[variant], SIZES[size], block && "btn-block");
var Button = ({
  label,
  children,
  color,
  variant,
  size,
  block,
  type = "button",
  className,
  ...props
}) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type, className: cx(buttonClassName({ color, variant, size, block }), className), ...props, children: children ?? label });

// src/components/typograph/TypographDivider.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var TypographDivider = ({ text, vertical = false, className }) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: cx("divider", vertical && "divider-horizontal", className), children: text });

// src/components/auth/AuthLogin.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var AuthLogin = ({ text, social = true }) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "flex min-h-screen items-center justify-center bg-base-200 p-4", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "card w-full max-w-md bg-base-100 shadow", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("form", { className: "card-body", onSubmit: (e) => e.preventDefault(), children: [
  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h1", { className: "card-title justify-center text-2xl", children: text }),
  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("fieldset", { className: "fieldset", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("label", { htmlFor: "email", className: "label", children: "E-mail" }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { id: "email", type: "email", autoComplete: "email", className: "input w-full" }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("label", { htmlFor: "password", className: "label", children: "Password" }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("input", { id: "password", type: "password", autoComplete: "current-password", className: "input w-full" })
  ] }),
  /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(Button, { type: "submit", color: "primary", block: true, className: "mt-2", children: [
    "Login ",
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_fa.FaArrowRight, {})
  ] }),
  social && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TypographDivider, { text: "or" }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(Button, { block: true, variant: "outline", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_fa.FaGoogle, {}),
      " Google"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(Button, { block: true, variant: "outline", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_fa.FaGithub, {}),
      " Github"
    ] })
  ] })
] }) }) });

// src/components/auth/AuthTicket.tsx
var import_fa2 = require("react-icons/fa");
var import_jsx_runtime5 = require("react/jsx-runtime");
var AuthTicket = ({ text }) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "flex min-h-screen items-center justify-center bg-base-200 p-4", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "card w-full max-w-md bg-base-100 shadow", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("form", { className: "card-body", onSubmit: (e) => e.preventDefault(), children: [
  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h1", { className: "card-title justify-center text-2xl", children: text }),
  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("fieldset", { className: "fieldset", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("label", { htmlFor: "ticket-id", className: "label", children: "ID" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { id: "ticket-id", type: "text", className: "input w-full" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("label", { htmlFor: "ticket-number", className: "label", children: "Ticket number" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("input", { id: "ticket-number", type: "text", className: "input w-full" })
  ] }),
  /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Button, { type: "submit", color: "primary", block: true, className: "mt-2", children: [
    "Find ",
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_fa2.FaArrowRight, {})
  ] })
] }) }) });

// src/components/banner/shared.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var TONES = {
  base: "bg-base-100 text-base-content",
  muted: "bg-base-200 text-base-content",
  neutral: "bg-neutral text-neutral-content",
  primary: "bg-primary text-primary-content",
  gradient: "bg-gradient-to-b from-primary/15 to-base-100 text-base-content"
};
var isSolidTone = (tone) => tone === "neutral" || tone === "primary";
var BannerActions = ({
  actions,
  tone,
  className
}) => {
  if (!actions?.length) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: cx("flex flex-wrap gap-3", className), children: actions.map((action, index) => {
    const color = action.color ?? (index === 0 && !isSolidTone(tone) ? "primary" : void 0);
    const variant = action.variant ?? (index === 0 ? "solid" : isSolidTone(tone) ? "outline" : "ghost");
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
      "a",
      {
        href: action.href,
        className: cx(
          buttonClassName({ color, variant }),
          // contorno/ghost sem cor em fundo colorido: herda a cor do texto do banner
          !color && variant !== "solid" && isSolidTone(tone) && "border-current text-current hover:bg-current/10"
        ),
        children: [
          action.label,
          action.icon
        ]
      },
      action.href + index
    );
  }) });
};
var BannerEyebrow = ({ badge, text }) => {
  if (!badge && !text) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "mb-6 inline-flex items-center gap-2 rounded-full bg-base-content/5 py-1 pl-1 pr-4 text-sm", children: [
    badge && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "badge badge-primary", children: badge }),
    text
  ] });
};

// src/components/banner/BannerBackground.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var BannerBackground = ({ title, description, actions, img, badge, announcement }) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "hero min-h-[28rem]", style: { backgroundImage: `url(${img})` }, children: [
  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "hero-overlay bg-neutral/70" }),
  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "hero-content max-w-screen-lg py-16 text-center text-neutral-content", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "max-w-3xl", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(BannerEyebrow, { badge, text: announcement }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h1", { className: "text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl", children: title }),
    description && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "mt-6 text-lg opacity-80", children: description }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(BannerActions, { actions, tone: "neutral", className: "mt-8 justify-center" })
  ] }) })
] });

// src/components/banner/BannerCta.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
var BannerCta = ({ title, description, actions, tone = "primary" }) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("section", { className: "px-4 py-12", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
  "div",
  {
    className: cx(
      "mx-auto flex max-w-screen-lg flex-col items-center gap-6 rounded-box p-8 text-center md:flex-row md:p-12 md:text-left",
      TONES[tone]
    ),
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "text-2xl font-medium tracking-tight sm:text-3xl", children: title }),
        description && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "mt-2 opacity-80", children: description })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(BannerActions, { actions, tone, className: "justify-center" })
    ]
  }
) });

// src/components/banner/BannerHero.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
var BannerHero = ({
  title,
  description,
  actions,
  badge,
  announcement,
  tone = "base",
  align = "center"
}) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("section", { className: cx("hero py-16 sm:py-20", TONES[tone]), children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: cx("hero-content w-full max-w-screen-lg", align === "center" ? "text-center" : "justify-start text-left"), children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "max-w-3xl", children: [
  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BannerEyebrow, { badge, text: announcement }),
  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { className: "text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl", children: title }),
  description && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "mt-6 text-lg opacity-80", children: description }),
  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BannerActions, { actions, tone, className: cx("mt-8", align === "center" && "justify-center") })
] }) }) });

// src/components/banner/BannerNewsletter.tsx
var import_fa3 = require("react-icons/fa");
var import_jsx_runtime10 = require("react/jsx-runtime");
var BannerNewsletter = ({
  title,
  description,
  placeholder = "seu@email.com",
  buttonText = "Inscrever",
  note,
  badge,
  announcement,
  tone = "gradient",
  onSubmit
}) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("section", { className: cx("hero py-16 sm:py-20", TONES[tone]), children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "hero-content w-full max-w-screen-lg text-center", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "w-full max-w-3xl", children: [
  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(BannerEyebrow, { badge, text: announcement }),
  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { className: "text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl", children: title }),
  description && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "mt-6 text-lg opacity-80", children: description }),
  /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
    "form",
    {
      className: "join mx-auto mt-8 flex w-full max-w-md",
      onSubmit: (e) => {
        e.preventDefault();
        onSubmit?.(String(new FormData(e.currentTarget).get("email") ?? ""));
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("label", { className: "input join-item w-full text-base-content", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_fa3.FaEnvelope, { className: "opacity-50" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "sr-only", children: "E-mail" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("input", { name: "email", type: "email", placeholder, required: true })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "submit", className: "btn btn-primary join-item", children: buttonText })
      ]
    }
  ),
  note && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "mt-3 text-xs opacity-60", children: note })
] }) }) });

// src/components/banner/BannerSplit.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var BannerSplit = ({
  title,
  description,
  actions,
  img,
  imgAlt = "",
  imgPosition = "end",
  badge,
  announcement,
  tone = "neutral"
}) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("section", { className: cx("hero py-16 sm:py-20", TONES[tone]), children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
  "div",
  {
    className: cx(
      "hero-content w-full max-w-screen-xl flex-col gap-12",
      imgPosition === "end" ? "lg:flex-row" : "lg:flex-row-reverse"
    ),
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "max-w-xl text-center lg:text-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(BannerEyebrow, { badge, text: announcement }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { className: "text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl", children: title }),
        description && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "mt-6 text-lg opacity-80", children: description }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(BannerActions, { actions, tone, className: "mt-8 justify-center lg:justify-start" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("img", { src: img, alt: imgAlt, className: "w-full max-w-xl rounded-box shadow-2xl" })
    ]
  }
) });

// src/components/card/CardProfile.tsx
var import_react = __toESM(require("react"), 1);

// src/components/card/linkSections.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var toHref = (value) => {
  if (EMAIL_RE.test(value)) return `mailto:${value}`;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return value;
  return `https://${value}`;
};
var toLabel = (value, maskEmail) => maskEmail && EMAIL_RE.test(value) ? value.replace("@", " [at] ").replace(/\./g, " [dot] ") : value;
var LinkSectionItem = ({
  item,
  maskEmail,
  className
}) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className, children: [
  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("dt", { className: "text-sm font-medium", children: item.section }),
  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("dd", { className: "text-sm", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ul", { children: item.items.map((value) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { href: toHref(value), className: "link link-primary link-hover", children: toLabel(value, maskEmail) }) }, value)) }) })
] });

// src/components/card/CardProfile.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
var RADIUS = {
  none: "rounded-none",
  box: "rounded-box",
  full: "rounded-full"
};
var CardProfile = ({
  separator = " \u2022 ",
  maskEmail = true,
  img = "https://placehold.co/200x92",
  imgRadius = "none",
  bio,
  links,
  footerLinks
}) => {
  const imgClassNames = cx("inline-block h-40", RADIUS[imgRadius]);
  const parsedLinks = links.map((item) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(LinkSectionItem, { item, maskEmail, className: "py-2" }, item.section));
  const parsedfooterLinks = footerLinks.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_react.default.Fragment, { children: [
    index > 0 && separator,
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { href: item.url, className: "link", children: item.name })
  ] }, item.url));
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "card w-72 bg-base-100 shadow", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("figure", { className: "px-4 pt-4", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("img", { className: imgClassNames, src: img, alt: "" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "card-body p-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "text-sm", children: bio }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("dl", { className: "divide-y divide-base-300 border-t border-base-300", children: parsedLinks }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "text-center text-sm text-base-content/60", children: parsedfooterLinks })
    ] })
  ] });
};

// src/components/card/CardLinkColumns.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
var COLUMNS = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4"
};
var CardLinkColumns = ({
  sections,
  columns = 3,
  title,
  maskEmail = true,
  card = true
}) => {
  const content = /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
    title && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { className: "mb-4 text-lg font-medium", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("dl", { className: cx("grid grid-cols-1 gap-6", COLUMNS[columns]), children: sections.map((item) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(LinkSectionItem, { item, maskEmail }, item.section)) })
  ] });
  if (!card) return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { children: content });
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "card bg-base-100 shadow", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "card-body", children: content }) });
};

// src/components/chat/ChatThread.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
var ChatThread = ({ messages }) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { children: messages.map((message, index) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: message.own ? "chat chat-end" : "chat chat-start", children: [
  /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "chat-header", children: [
    message.author,
    " ",
    message.date && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("time", { className: "text-xs opacity-50", children: message.date })
  ] }),
  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: message.own ? "chat-bubble chat-bubble-primary" : "chat-bubble", children: message.text })
] }, index)) });

// src/components/feature/FeatureGrid.tsx
var import_fa4 = require("react-icons/fa");
var import_jsx_runtime16 = require("react/jsx-runtime");
var FeatureGrid = ({ img, title, description, items }) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("section", { className: "bg-neutral text-neutral-content", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20 lg:max-w-7xl lg:px-8", children: [
  /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "grid gap-8 md:grid-cols-3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "md:col-span-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h2", { className: "text-3xl font-medium tracking-tight sm:text-4xl", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "mt-4 opacity-80", children: description })
    ] }),
    img && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "text-center", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("img", { className: "inline-block rounded-box", src: img, alt: "" }) })
  ] }),
  /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "mt-8 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-2 md:gap-12 lg:grid-cols-3", children: items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex items-start gap-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "shrink-0 rounded-box bg-base-content/10 p-4 text-xl", children: item.icon ?? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_fa4.FaGraduationCap, {}) }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h3", { className: "text-lg font-medium", children: item.title }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "mt-1 text-sm opacity-80", children: item.description })
    ] })
  ] }, index)) })
] }) });

// src/components/icon/Icon.tsx
var import_gi = require("react-icons/gi");
var import_fa5 = require("react-icons/fa");
var import_fi = require("react-icons/fi");
var import_jsx_runtime17 = require("react/jsx-runtime");
var icons = {
  sun: import_fa5.FaSun,
  moon: import_fa5.FaMoon,
  monitor: import_fi.FiMonitor,
  duck: import_gi.GiPlasticDuck,
  github: import_fa5.FaGithub,
  instagram: import_fa5.FaInstagram,
  linkedin: import_fa5.FaLinkedin,
  mastodon: import_fa5.FaMastodon,
  whatsapp: import_fa5.FaWhatsapp,
  envelope: import_fa5.FaEnvelope,
  globe: import_fa5.FaGlobeAmericas,
  check: import_fa5.FaCheckCircle,
  tools: import_fa5.FaTools,
  exclamation: import_fa5.FaExclamationCircle,
  times: import_fa5.FaTimesCircle,
  question: import_fa5.FaQuestionCircle,
  "arrow-up": import_fa5.FaArrowUp,
  "arrow-left": import_fa5.FaArrowLeft,
  rss: import_fa5.FaRss
};
function Icon({ name, className, size, ...rest }) {
  const IconComponent = icons[name];
  if (!IconComponent) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(IconComponent, { className, size, ...rest });
}

// src/components/footer/shared.tsx
var import_jsx_runtime18 = require("react/jsx-runtime");
var FOOTER_WIDTHS = {
  /** Mesma largura do container do site (`max-w-7xl`). */
  site: "max-w-2xl sm:px-6 lg:max-w-7xl lg:px-8",
  sm: "max-w-screen-sm sm:px-6",
  md: "max-w-screen-md",
  lg: "max-w-screen-lg",
  xl: "max-w-screen-xl"
};
var FOOTER_LINE = "border-t border-base-300";
var FooterSocials = ({ socials }) => {
  if (!socials?.length) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("nav", { className: "flex gap-1", children: socials.map((social) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
    "a",
    {
      href: social.href,
      "aria-label": social.label,
      title: social.label,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "btn btn-ghost btn-sm btn-square",
      children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { name: social.icon, size: 16 })
    },
    social.href
  )) });
};
var FooterCopyright = ({ year, brand }) => /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("p", { className: "opacity-60", children: [
  "\xA9 ",
  year,
  " ",
  brand
] });

// src/components/footer/Footer.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
var Footer = ({
  brand = "Patopolis",
  year = (/* @__PURE__ */ new Date()).getFullYear(),
  links,
  socials,
  center = false,
  width = "xl",
  contained = false,
  borderless = false,
  note,
  extra
}) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("footer", { className: cx("bg-base-100 text-base-content", !contained && !borderless && FOOTER_LINE), children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: cx("mx-auto px-4", FOOTER_WIDTHS[width]), children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
  "div",
  {
    className: cx(
      "flex flex-col items-center gap-4 py-6 text-sm",
      contained && !borderless && FOOTER_LINE,
      !center && "sm:flex-row sm:justify-between"
    ),
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex flex-wrap items-center gap-x-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(FooterCopyright, { year, brand }),
        note && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "opacity-60", children: note })
      ] }),
      links && links.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("nav", { className: "flex flex-wrap justify-center gap-x-6 gap-y-2", children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("a", { href: link.href, className: "link link-hover opacity-80", children: link.label }, link.href)) }),
      (socials?.length || extra) && /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(FooterSocials, { socials }),
        extra
      ] })
    ]
  }
) }) });

// src/components/footer/FooterColumns.tsx
var import_jsx_runtime20 = require("react/jsx-runtime");
var FooterColumns = ({
  logo = /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon, { name: "duck", size: 40, className: "text-primary" }),
  brand = "Patopolis",
  slogan,
  columns,
  socials,
  year = (/* @__PURE__ */ new Date()).getFullYear(),
  width = "xl",
  contained = false,
  borderless = false,
  aside,
  background = "muted"
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
    "footer",
    {
      className: cx(
        background === "muted" ? "bg-base-200" : "bg-base-100",
        "text-base-content",
        !contained && !borderless && FOOTER_LINE
      ),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: cx("mx-auto px-4", FOOTER_WIDTHS[width]), children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: cx("footer gap-10 py-10 sm:footer-horizontal", contained && !borderless && FOOTER_LINE), children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("aside", { className: "max-w-xs", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("a", { href: "/", className: "flex items-center gap-3", children: [
              logo,
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "text-2xl font-semibold", children: brand })
            ] }),
            slogan && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "opacity-70", children: slogan }),
            aside && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "mt-6", children: aside })
          ] }),
          columns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("nav", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h6", { className: "footer-title", children: column.title }),
            column.links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("a", { href: link.href, className: "link link-hover", children: link.label }, link.href + link.label))
          ] }, column.title))
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: cx(!contained && FOOTER_LINE), children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: cx("mx-auto px-4", FOOTER_WIDTHS[width]), children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
          "div",
          {
            className: cx(
              "flex flex-col items-center gap-4 py-4 text-sm sm:flex-row sm:justify-between",
              contained && FOOTER_LINE
            ),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(FooterCopyright, { year, brand }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(FooterSocials, { socials })
            ]
          }
        ) }) })
      ]
    }
  );
};

// src/components/marker/Marker.tsx
var import_jsx_runtime21 = require("react/jsx-runtime");
var COLORS3 = {
  neutral: "badge-neutral",
  primary: "badge-primary",
  secondary: "badge-secondary",
  accent: "badge-accent",
  info: "badge-info",
  success: "badge-success",
  warning: "badge-warning",
  error: "badge-error"
};
var VARIANTS2 = {
  solid: "",
  soft: "badge-soft",
  outline: "badge-outline",
  dash: "badge-dash",
  ghost: "badge-ghost"
};
var SIZES2 = {
  xs: "badge-xs",
  sm: "badge-sm",
  md: "",
  lg: "badge-lg",
  xl: "badge-xl"
};
var Marker = ({
  text,
  icon,
  color = "neutral",
  variant = "solid",
  size = "md",
  className
}) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("span", { className: cx("badge", COLORS3[color], VARIANTS2[variant], SIZES2[size], className), children: [
  icon,
  text
] });

// src/components/marker/Tag.tsx
var import_fa6 = require("react-icons/fa");
var import_jsx_runtime22 = require("react/jsx-runtime");
var Tag = (props) => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Marker, { icon: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_fa6.FaHashtag, {}), variant: "soft", ...props });

// src/components/menu/Classic.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
var Classic = ({
  brand = "Patopolis",
  links,
  auth = true,
  user,
  onLogin,
  onLogout,
  onCreateAccount
}) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("header", { className: "navbar bg-base-100 border-b border-base-300 px-4", children: [
  /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "flex-1", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("a", { href: "/", className: "text-xl font-semibold", children: brand }) }),
  links && links.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("ul", { className: "menu menu-horizontal px-1", children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("a", { href: link.href, children: link.label }) }, link.href)) }),
  auth && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "flex items-center gap-2", children: user ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { className: "text-sm", children: [
      "Welcome, ",
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: user.name }),
      "!"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Button, { size: "sm", variant: "ghost", onClick: onLogout, label: "Log out" })
  ] }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Button, { size: "sm", variant: "ghost", onClick: onLogin, label: "Log in" }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Button, { size: "sm", color: "primary", onClick: onCreateAccount, label: "Sign up" })
  ] }) })
] });

// src/components/navigation/BackLink.tsx
var import_jsx_runtime24 = require("react/jsx-runtime");
var BackLink = ({ href, label = "Voltar" }) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("a", { href, className: "btn btn-ghost btn-sm -ml-3 gap-2", children: [
  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Icon, { name: "arrow-left", size: 12 }),
  label
] });

// src/components/page/PageShell.tsx
var import_react2 = __toESM(require("react"), 1);
var import_jsx_runtime25 = require("react/jsx-runtime");
var PageShell = ({ children, menu = true, links, auth = true, footer = /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Footer, {}) }) => {
  const [user, setUser] = import_react2.default.useState();
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex min-h-screen flex-col bg-base-100 text-base-content", children: [
    menu && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
      Classic,
      {
        links,
        auth,
        user,
        onLogin: () => setUser({ name: "Jane Doe" }),
        onLogout: () => setUser(void 0),
        onCreateAccount: () => setUser({ name: "Jane Doe" })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("main", { className: "flex-1", children }),
    footer
  ] });
};

// src/components/post/PostBody.tsx
var import_jsx_runtime26 = require("react/jsx-runtime");
var PostBody = ({ children, serif = true }) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: cx("space-y-6 tracking-wide", serif && "font-serif"), children });

// src/components/post/PostCard.tsx
var import_jsx_runtime27 = require("react/jsx-runtime");
var PostCard = ({ title, href, date, excerpt, tags }) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("article", { className: "card bg-base-200", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "card-body", children: [
  date && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "text-sm opacity-60", children: date }),
  /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h2", { className: "card-title", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("a", { href, className: "link link-hover", children: title }) }),
  excerpt && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "opacity-80", children: excerpt }),
  tags && tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "flex flex-wrap gap-2", children: tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Tag, { text: tag }, tag)) })
] }) });

// src/components/post/PostHeader.tsx
var import_jsx_runtime28 = require("react/jsx-runtime");
var PostHeader = ({ title, date, subtitle, meta, align = "center", size = "lg" }) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("header", { className: cx("space-y-1", align === "center" && "text-center"), children: [
  (meta ?? date) && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "text-sm text-base-content/70", children: meta ?? date }),
  /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h1", { className: cx("font-medium tracking-tight", size === "lg" ? "text-3xl sm:text-5xl" : "text-2xl"), children: title }),
  subtitle && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "mt-4 text-lg text-base-content/70", children: subtitle })
] });

// src/components/post/PostList.tsx
var import_jsx_runtime29 = require("react/jsx-runtime");
var PostList = ({ posts, emptyText = "Nenhum post ainda." }) => {
  if (posts.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "opacity-60", children: emptyText });
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "space-y-4", children: posts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(PostCard, { ...post }, post.href + post.title)) });
};

// src/components/sidebar/SidebarCollapsable.tsx
var import_react3 = require("react");
var import_fi2 = require("react-icons/fi");
var import_jsx_runtime30 = require("react/jsx-runtime");
var DEFAULT_ITEMS = [
  { title: "Dashboard", icon: import_fi2.FiHome },
  { title: "Sales", icon: import_fi2.FiDollarSign, notifs: 3 },
  { title: "View Site", icon: import_fi2.FiMonitor },
  { title: "Products", icon: import_fi2.FiShoppingCart },
  { title: "Tags", icon: import_fi2.FiTag },
  { title: "Analytics", icon: import_fi2.FiBarChart },
  { title: "Members", icon: import_fi2.FiUsers }
];
var SidebarCollapsable = ({
  title = "Patopolis",
  subtitle = "Pro Plan",
  items = DEFAULT_ITEMS,
  defaultOpen = false,
  onSelect
}) => {
  const [open, setOpen] = (0, import_react3.useState)(defaultOpen);
  const [selected, setSelected] = (0, import_react3.useState)(items[0]?.title);
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
    "nav",
    {
      className: cx(
        "sticky top-0 flex h-screen shrink-0 flex-col border-r border-base-300 bg-base-100 transition-[width] duration-200",
        open ? "w-56" : "w-16"
      ),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "flex items-center gap-2 border-b border-base-300 p-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "grid size-10 shrink-0 place-content-center rounded-box bg-primary font-bold text-primary-content", children: title.charAt(0) }),
          open && /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "overflow-hidden whitespace-nowrap", children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "block text-xs font-semibold", children: title }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "block text-xs opacity-60", children: subtitle })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("ul", { className: "menu w-full flex-1 flex-nowrap gap-1 p-2", children: items.map(({ title: itemTitle, icon: Icon2, notifs }) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
          "button",
          {
            type: "button",
            "aria-label": itemTitle,
            className: cx("flex h-10 items-center", selected === itemTitle && "menu-active", !open && "tooltip tooltip-right"),
            "data-tip": open ? void 0 : itemTitle,
            onClick: () => {
              setSelected(itemTitle);
              onSelect?.(itemTitle);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon2, { className: "size-5 shrink-0" }),
              open && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "flex-1 truncate text-left text-xs font-medium", children: itemTitle }),
              open && notifs ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "badge badge-primary badge-sm", children: notifs }) : null
            ]
          }
        ) }, itemTitle)) }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          "button",
          {
            type: "button",
            "aria-label": open ? "Recolher" : "Expandir",
            "aria-expanded": open,
            className: "btn btn-ghost rounded-none border-t border-base-300",
            onClick: () => setOpen((v) => !v),
            children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_fi2.FiChevronsRight, { className: cx("size-5 transition-transform", open && "rotate-180") })
          }
        )
      ]
    }
  );
};

// src/components/sidebar/SidebarIcon.tsx
var import_react4 = require("react");
var import_si = require("react-icons/si");
var import_jsx_runtime31 = require("react/jsx-runtime");
var DEFAULT_ITEMS2 = [
  { label: "Tailwind", icon: import_si.SiTailwindcss },
  { label: "React", icon: import_si.SiReact },
  { label: "JavaScript", icon: import_si.SiJavascript },
  { label: "Framer", icon: import_si.SiFramer },
  { label: "CSS", icon: import_si.SiCss }
];
var SidebarIcon = ({ items = DEFAULT_ITEMS2, onSelect }) => {
  const [selected, setSelected] = (0, import_react4.useState)(0);
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("nav", { className: "h-screen w-fit bg-neutral p-2 text-neutral-content", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("ul", { className: "menu gap-2", children: items.map(({ label, icon: Icon2 }, index) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
    "button",
    {
      type: "button",
      "aria-label": label,
      "data-tip": label,
      className: cx("tooltip tooltip-right text-xl", selected === index && "menu-active"),
      onClick: () => {
        setSelected(index);
        onSelect?.(index);
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Icon2, {})
    }
  ) }, label)) }) });
};

// src/components/ticket/TicketHeader.tsx
var import_jsx_runtime32 = require("react/jsx-runtime");
var TicketHeader = ({ title, status, statusColor = "neutral" }) => /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
  /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("h1", { className: "text-2xl font-medium tracking-tight", children: title }),
  status && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(Marker, { text: status, color: statusColor })
] });

// src/components/layout-tokens.ts
var CONTAINER = "mx-auto max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8";
var SECTION = "py-16 sm:py-20";
var TEXT = {
  /** Título principal da página (h1). */
  display: "text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl",
  /** Título de seção (h2). */
  heading: "text-3xl font-medium tracking-tight sm:text-4xl",
  /** Título de cartão (h3). */
  title: "text-xl font-medium",
  /** Texto de apoio grande, abaixo de títulos. */
  lead: "text-lg text-base-content/70 sm:text-xl",
  /** Corpo de texto secundário. */
  body: "text-base text-base-content/70 sm:text-lg",
  /** Texto atenuado. */
  muted: "text-base-content/70"
};
var SURFACE = "rounded-box bg-base-200";
var OUTLINE = "rounded-box border border-base-300";
var ACTION = "btn btn-primary h-auto min-h-0 px-5 py-3 text-base font-medium";

// src/components/section/Section.tsx
var import_jsx_runtime33 = require("react/jsx-runtime");
var SIZES3 = {
  site: CONTAINER,
  md: "mx-auto max-w-screen-md px-4 sm:px-6",
  sm: "mx-auto max-w-screen-sm px-4 sm:px-6"
};
var Container = ({ children, size = "site", className }) => /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: cx(SIZES3[size], className), children });
var Section = ({ children, id, size, className, sectionClassName }) => /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("section", { id, className: cx(SECTION, sectionClassName), children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(Container, { size, className, children }) });

// src/components/section/SectionHeader.tsx
var import_jsx_runtime34 = require("react/jsx-runtime");
var SectionHeader = ({ title, subtitle, as = "h2", align = "start", className }) => {
  const Heading = as;
  return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: cx("flex flex-col gap-4 sm:gap-6", align === "center" && "text-center", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(Heading, { className: as === "h1" ? TEXT.display : TEXT.heading, children: title }),
    subtitle && /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: cx(TEXT.lead, align === "center" ? "mx-auto max-w-xl" : "max-w-lg"), children: subtitle })
  ] });
};

// src/components/section/Html.tsx
var import_jsx_runtime35 = require("react/jsx-runtime");
var Html = ({
  value,
  as: Tag2 = "span",
  className
}) => typeof value === "string" ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(Tag2, { className, dangerouslySetInnerHTML: { __html: value } }) : /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(Tag2, { className, children: value });

// src/components/theme/themeScript.ts
var THEME_SCRIPT = `(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  function apply(theme) {
    if (theme === 'light' || theme === 'dark') root.setAttribute('data-theme', theme);
    else root.removeAttribute('data-theme');
  }
  try { apply(localStorage.getItem(KEY)); } catch (e) {}
  document.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target.closest('[data-set-theme]') : null;
    if (!target) return;
    var theme = target.getAttribute('data-set-theme');
    if (theme === 'toggle') {
      var current = root.getAttribute('data-theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      theme = current === 'dark' ? 'light' : 'dark';
    }
    try {
      if (theme === 'system') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, theme);
    } catch (e) {}
    apply(theme);
  });
})();`;

// src/components/theme/ThemeToggle.tsx
var import_jsx_runtime36 = require("react/jsx-runtime");
var ThemeToggle = ({ label = "Alternar tema", className }) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
  "button",
  {
    type: "button",
    "data-set-theme": "toggle",
    "aria-label": label,
    title: label,
    className: cx("btn btn-ghost btn-square h-12 w-12", className),
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Icon, { name: "sun", className: "hidden h-6 w-6 dark:block" }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Icon, { name: "moon", className: "h-6 w-6 dark:hidden" })
    ]
  }
);
var ThemeSwitcher = ({
  labels = { light: "Tema claro", dark: "Tema escuro", system: "Tema do sistema" },
  className
}) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: cx("flex items-center gap-1", className), children: ["light", "dark", "system"].map((theme) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
  "button",
  {
    type: "button",
    "data-set-theme": theme,
    "aria-label": labels[theme],
    title: labels[theme],
    className: "btn btn-ghost btn-sm btn-circle",
    children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Icon, { name: theme === "light" ? "sun" : theme === "dark" ? "moon" : "monitor", size: 16 })
  },
  theme
)) });

// src/components/banner/BannerPhoto.tsx
var import_jsx_runtime37 = require("react/jsx-runtime");
var BannerPhoto = ({ title, subtitle, photo }) => /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(Section, { className: "flex flex-col gap-16", children: [
  /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: "max-w-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(SectionHeader, { as: "h1", title, subtitle }) }),
  /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(PhotoFigure, { photo, className: "h-auto w-full rounded-3xl", width: 1280, height: 640 })
] });
var PhotoFigure = ({
  photo,
  className,
  figureClassName,
  width,
  height
}) => /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("figure", { className: figureClassName, children: [
  /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
    "img",
    {
      className,
      width: photo.width ?? width,
      height: photo.height ?? height,
      src: photo.url,
      alt: photo.alt ?? ""
    }
  ),
  photo.credit && /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("figcaption", { className: "mt-2 text-center text-sm text-base-content/70", children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Html, { value: photo.credit, as: "div" }) })
] });

// src/components/banner/BannerHeading.tsx
var import_jsx_runtime38 = require("react/jsx-runtime");
var BannerHeading = ({ title, subtitle }) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(SectionHeader, { as: "h1", align: "center", title, subtitle }) });

// src/components/banner/BannerBox.tsx
var import_jsx_runtime39 = require("react/jsx-runtime");
var BannerBox = ({ title, subtitle, action }) => /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(Section, { className: "text-center", children: /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("div", { className: cx(SURFACE, "flex flex-col items-center gap-8 px-5 py-16 sm:gap-10"), children: [
  /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("div", { className: "flex flex-col gap-4 sm:gap-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("h2", { className: cx("mx-auto", TEXT.heading), children: title }),
    subtitle && /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(Html, { value: subtitle, as: "p", className: "mx-auto max-w-2xl text-lg text-base-content/70" })
  ] }),
  action && /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("a", { href: action.href, target: action.target, className: ACTION, children: action.label })
] }) });

// src/components/content/ContentSplit.tsx
var import_jsx_runtime40 = require("react/jsx-runtime");
var ContentSplit = ({ title, text, action }) => /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "grid gap-12 lg:grid-cols-3 lg:gap-8", children: [
  /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("h2", { className: TEXT.heading, children: title }),
  /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "flex flex-col items-start gap-8 sm:gap-10 lg:col-span-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(Html, { value: text, as: "p", className: TEXT.body }),
    action && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("a", { href: action.href, target: action.target, className: ACTION, children: action.label })
  ] })
] }) });

// src/components/accordion/AccordionList.tsx
var import_jsx_runtime41 = require("react/jsx-runtime");
var AccordionList = ({ title, items, group = "accordion" }) => /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("div", { className: "grid gap-12 lg:grid-cols-3 lg:gap-8", children: [
  /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("h2", { className: TEXT.heading, children: title }),
  /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("div", { className: "-mt-3 lg:col-span-2", children: items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(
    "details",
    {
      name: group,
      className: "collapse collapse-arrow rounded-box border-b border-base-300 open:border-transparent open:bg-base-200",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("summary", { className: "collapse-title px-4 py-6 text-lg font-medium", children: [
          /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(Html, { value: item.name }),
          item.type && /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "badge badge-soft badge-accent ml-2 align-middle", children: item.type })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("div", { className: "collapse-content px-4 pr-6", children: /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(Html, { value: item.description, as: "p", className: "text-base text-base-content/70" }) })
      ]
    },
    index
  )) })
] }) });

// src/components/card/CardGrid.tsx
var import_jsx_runtime42 = require("react/jsx-runtime");
var CardGrid = ({ title, items, linkLabel = "ver mais" }) => /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("div", { className: "flex flex-col gap-12 sm:gap-16", children: [
  /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("h2", { className: TEXT.heading, children: title }),
  /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("div", { className: "grid gap-8 lg:grid-cols-3", children: items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("div", { className: cx(SURFACE, "flex flex-col gap-12 px-6 py-8"), children: /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("h3", { className: TEXT.title, children: item.name }),
    /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(Html, { value: item.description, as: "p", className: TEXT.body }),
    item.url && /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("p", { className: "flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("a", { href: item.url, className: "link link-hover px-5 py-1 text-base font-medium text-base-content/70", children: linkLabel }) })
  ] }) }, index)) })
] }) });

// src/components/card/CardColumns.tsx
var import_jsx_runtime43 = require("react/jsx-runtime");
var CardColumns = ({ title, columns }) => /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "flex flex-col gap-8 lg:gap-12", children: [
  /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("h2", { className: TEXT.heading, children: title }),
  /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("div", { className: "grid gap-8 lg:grid-cols-2", children: columns.map((column, index) => /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("div", { className: cx("space-y-8", index === 1 && "lg:mt-16"), children: column.map((item, itemIndex) => /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: cx(SURFACE, "flex flex-col gap-4 px-6 py-8"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("h3", { className: TEXT.title, children: item.name }),
    /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(Html, { value: item.description, as: "p", className: TEXT.body })
  ] }, itemIndex)) }, index)) })
] }) });

// src/components/card/TeamGrid.tsx
var import_jsx_runtime44 = require("react/jsx-runtime");
var TeamGrid = ({ title = "nosso time", items }) => /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { className: "space-y-12", children: [
  /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("h2", { className: TEXT.heading, children: title }),
  /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("ul", { role: "list", className: "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("li", { className: cx(OUTLINE, "px-6 py-8"), children: /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { className: "space-y-6", children: [
    /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("img", { className: "mx-auto h-auto w-3xs rounded-box", src: item.image, alt: item.name }),
    /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { className: "text-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("h3", { className: "text-lg font-medium", children: item.name }),
      /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("p", { className: cx("text-base", TEXT.muted), children: item.role })
    ] })
  ] }) }, item.name)) })
] }) });

// src/components/contact/ContactCards.tsx
var import_jsx_runtime45 = require("react/jsx-runtime");
var ContactCards = ({ items }) => /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("dl", { className: "grid gap-6 lg:grid-cols-3", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { className: cx(SURFACE, "px-6 py-8"), children: [
  /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("dt", { className: "sr-only", children: item.label }),
  /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("dd", { className: "flex h-full flex-col justify-between gap-12", children: [
    /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(Icon, { name: item.icon, className: "h-6 w-6 text-primary" }),
    /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("p", { className: "text-base font-medium", children: item.href ? /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("a", { href: item.href, children: item.value }) : item.value })
  ] })
] }, item.label)) }) });
var contactItems = ({ phone, email, address }) => {
  const items = [];
  if (phone) items.push({ icon: "whatsapp", label: "Telefone", value: phone, href: `https://wa.me/${phone.replace(/[ .+\-()]/g, "")}` });
  if (email) items.push({ icon: "envelope", label: "Email", value: email, href: `mailto:${email}` });
  if (address) items.push({ icon: "globe", label: "Site", value: address, href: `https://${address}` });
  return items;
};

// src/components/form/FormSplit.tsx
var import_jsx_runtime46 = require("react/jsx-runtime");
var FIELD = "w-full px-4 py-4 h-auto text-base placeholder:text-base-content/60";
var FormSplit = ({
  title,
  subtitle,
  note,
  action,
  method = "POST",
  fields,
  submitLabel = "enviar",
  fieldTone = "base"
}) => {
  const tone = fieldTone === "muted" ? "bg-base-200" : "bg-base-100";
  return /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { className: "grid gap-12 lg:grid-cols-2 lg:gap-8", children: [
    /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { className: "flex flex-col gap-4 sm:gap-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("h2", { className: TEXT.heading, children: title }),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("p", { className: cx("max-w-lg", TEXT.lead), children: subtitle }),
      note && /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("p", { className: cx("max-w-lg italic", TEXT.lead), children: note })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("form", { action, method, className: "mt-3 flex flex-col gap-y-6", children: [
      fields.map((field) => {
        const id = `field-${field.name}`;
        const common = { id, name: field.name, required: field.required, autoComplete: field.autoComplete };
        return /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("label", { htmlFor: id, className: "sr-only", children: field.label }),
          field.type === "textarea" ? /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("textarea", { ...common, rows: field.rows ?? 3, placeholder: field.placeholder, className: cx("textarea", FIELD, tone) }) : field.type === "select" ? /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("select", { ...common, className: cx("select", FIELD, tone), defaultValue: "", children: [
            /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("option", { value: "", disabled: true, children: field.placeholder ?? "--" }),
            field.options?.map((option) => /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("option", { value: option.value, children: option.label }, option.value))
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("input", { ...common, type: field.type ?? "text", placeholder: field.placeholder, className: cx("input", FIELD, tone) })
        ] }, field.name);
      }),
      /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("button", { type: "submit", className: cx(ACTION, "w-full"), children: submitLabel })
    ] })
  ] }) });
};

// src/components/media/MediaSplit.tsx
var import_jsx_runtime47 = require("react/jsx-runtime");
var MediaSplit = ({ title, text, photo, stats }) => /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "grid gap-16 lg:grid-cols-2 lg:gap-24", children: [
  /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(
    PhotoFigure,
    {
      photo,
      figureClassName: "max-w-lg",
      className: "mx-auto h-auto w-full max-w-xl rounded-3xl",
      width: 576,
      height: 864
    }
  ),
  /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "flex flex-col gap-10", children: [
    /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "space-y-8 sm:space-y-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("h2", { className: TEXT.heading, children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(Html, { value: text, as: "div", className: `space-y-6 ${TEXT.body}` })
    ] }),
    stats && stats.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("dl", { className: "grid grid-cols-1 gap-6 sm:grid-cols-2", children: stats.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "rounded-box border border-base-300 p-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("dt", { className: "text-base", children: stat.name }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("dd", { className: "text-3xl font-medium tracking-tight", children: stat.value })
    ] }, stat.name)) })
  ] })
] }) });

// src/components/pricing/PricingTable.tsx
var import_ri = require("react-icons/ri");
var import_jsx_runtime48 = require("react/jsx-runtime");
var PricingTable = ({ items }) => /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("div", { className: "-mt-8 grid gap-8 lg:mt-0 lg:grid-cols-3", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("div", { className: cx("relative flex flex-col gap-8 rounded-box p-8", item.isFlagged && "bg-base-200"), children: [
  /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("div", { className: "flex-1", children: [
    /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("h2", { className: TEXT.title, children: item.name }),
    /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("p", { className: "mt-4 flex items-baseline", children: [
      /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("span", { className: "text-4xl font-medium tracking-tight", children: item.price }),
      item.periodicity && /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("span", { className: cx("ml-1 text-sm font-medium", TEXT.muted), children: item.periodicity })
    ] }),
    item.description && /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { className: cx("mt-6", TEXT.muted), children: item.description }),
    /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("ul", { role: "list", className: "mt-6 space-y-6", children: item.features.map((feature) => /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("li", { className: "flex gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_ri.RiCheckboxCircleFill, { className: "h-6 w-6 shrink-0 text-primary", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("span", { children: feature })
    ] }, feature)) })
  ] }),
  /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("a", { href: item.action?.href ?? "#", className: cx(ACTION, "w-full"), children: item.action?.label ?? "Assinar" })
] }, item.name)) }) });

// src/components/testimonial/Testimonials.tsx
var import_ri2 = require("react-icons/ri");
var import_jsx_runtime49 = require("react/jsx-runtime");
var Testimonials = ({ title, items, stars = 3 }) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "flex flex-col items-center gap-12 lg:gap-20", children: [
  /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("h2", { className: cx("mx-auto max-w-xl text-center", TEXT.heading), children: title }),
  /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "grid divide-y divide-base-300 lg:grid-cols-3 lg:divide-x lg:divide-y-0", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("figure", { className: "mx-auto flex max-w-lg flex-col items-center gap-6 py-8 lg:px-8 lg:py-0", children: [
    /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "flex flex-row gap-2", children: Array.from({ length: stars }).map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_ri2.RiStarFill, { className: "h-6 w-6 text-primary", "aria-hidden": "true" }, index)) }),
    /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("blockquote", { className: cx("text-center text-lg italic leading-loose", TEXT.muted), children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("p", { children: item.message }) }),
    /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("figcaption", { className: "flex flex-col gap-4", children: [
      item.image && /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("img", { className: "mx-auto h-8 w-8 rounded-sm", src: item.image, alt: "" }),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "text-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "text-base font-medium", children: item.name }),
        item.description && /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: cx("text-sm", TEXT.muted), children: item.description })
      ] })
    ] })
  ] }, item.name)) })
] }) });

// src/components/tech/TechGrid.tsx
var import_react5 = require("react");
var import_bi = require("react-icons/bi");
var import_di = require("react-icons/di");
var import_fa7 = require("react-icons/fa");
var import_si2 = require("react-icons/si");
var import_tb = require("react-icons/tb");
var import_jsx_runtime50 = require("react/jsx-runtime");
var TECH_ICONS = {
  FaUbuntu: import_fa7.FaUbuntu,
  FaCloudflare: import_fa7.FaCloudflare,
  FaLinux: import_fa7.FaLinux,
  FaAws: import_fa7.FaAws,
  FaPython: import_fa7.FaPython,
  FaGitAlt: import_fa7.FaGitAlt,
  FaDocker: import_fa7.FaDocker,
  FaGithub: import_fa7.FaGithub,
  FaGitlab: import_fa7.FaGitlab,
  FaFly: import_fa7.FaFly,
  DiGo: import_di.DiGo,
  DiHeroku: import_di.DiHeroku,
  DiDebian: import_di.DiDebian,
  DiCssTricks: import_di.DiCssTricks,
  SiGithubactions: import_si2.SiGithubactions,
  SiKubernetes: import_si2.SiKubernetes,
  SiCircleci: import_si2.SiCircleci,
  SiAnsible: import_si2.SiAnsible,
  SiHelm: import_si2.SiHelm,
  SiSqlite: import_si2.SiSqlite,
  SiBitwarden: import_si2.SiBitwarden,
  SiVault: import_si2.SiVault,
  SiOpentofu: import_si2.SiOpentofu,
  SiDeno: import_si2.SiDeno,
  TbBrandTerraform: import_tb.TbBrandTerraform,
  BiLogoPostgresql: import_bi.BiLogoPostgresql,
  BiInfinite: import_bi.BiInfinite
};
var TechGrid = ({ techs, categories }) => {
  const [active, setActive] = (0, import_react5.useState)(null);
  return /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("div", { className: "mb-4 flex flex-wrap gap-2", children: categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
      "button",
      {
        type: "button",
        "aria-pressed": active === category.id,
        onClick: () => setActive((current) => current === category.id ? null : category.id),
        className: cx("btn btn-sm font-medium", active === category.id ? "btn-primary" : "btn-ghost bg-base-200"),
        children: category.label
      },
      category.id
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("div", { className: "grid grid-cols-3 gap-4 sm:grid-cols-4", children: techs.map((tech) => {
      const TechIcon = TECH_ICONS[tech.iconKey];
      return /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(
        "div",
        {
          className: cx(
            "flex flex-col items-center justify-center gap-2 rounded-box border border-base-300 bg-base-100 px-3 py-5",
            "transition-opacity duration-200",
            active !== null && tech.cat !== active ? "opacity-20" : "opacity-100"
          ),
          children: [
            TechIcon && /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(TechIcon, { size: 32 }),
            /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("span", { className: "text-center text-xs font-medium text-base-content/60", children: tech.name })
          ]
        },
        tech.name
      );
    }) })
  ] });
};
var TechSection = ({ title, text, techs, categories }) => /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("div", { className: "flex flex-col gap-16 lg:flex-row", children: [
  /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("div", { className: "flex flex-col justify-center gap-4 lg:w-1/2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("h2", { className: TEXT.heading, children: title }),
    text && /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("p", { className: cx("text-lg leading-relaxed", TEXT.muted), children: text })
  ] }),
  /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("div", { className: "lg:w-1/2", children: /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(TechGrid, { techs, categories }) })
] }) });

// src/components/menu/SiteHeader.tsx
var import_jsx_runtime51 = require("react/jsx-runtime");
var Chevron = () => /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("svg", { className: "h-4 w-4", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "none", children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("path", { stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "m19 9-7 7-7-7" }) });
var SiteHeader = ({
  brand,
  brandHref = "/",
  logo = /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(Icon, { name: "duck", className: "h-8 w-auto -scale-x-100" }),
  items = [],
  action,
  themeToggle = true,
  menuLabel = "Abrir menu"
}) => /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("nav", { className: cx("navbar min-h-0 flex-wrap py-4", CONTAINER), children: [
  /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("div", { className: cx("navbar-start w-auto flex-1", items.length > 0 && "md:flex-none"), children: /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("a", { href: brandHref, className: "flex items-center gap-3", children: [
    logo,
    /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("span", { className: "self-center whitespace-nowrap text-xl font-semibold", children: brand })
  ] }) }),
  items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("ul", { className: "navbar-center hidden flex-1 items-center justify-center gap-8 font-medium md:flex", children: items.map(
    (item) => item.children ? /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("li", { className: "dropdown dropdown-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { tabIndex: 0, role: "button", className: "flex cursor-pointer items-center gap-1.5", children: [
        item.label,
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(Chevron, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(
        "ul",
        {
          tabIndex: 0,
          className: "dropdown-content menu z-10 mt-3 w-max gap-1 rounded-box bg-primary p-4 text-sm text-primary-content shadow",
          children: item.children.map((child) => /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("a", { href: child.href, className: "px-0 py-1 hover:bg-transparent hover:underline", children: child.label }) }, child.href))
        }
      )
    ] }, item.label) : /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("a", { href: item.href, className: "hover:underline", children: item.label }) }, item.label)
  ) }),
  /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "navbar-end w-auto gap-1 md:gap-2", children: [
    themeToggle && /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(ThemeToggle, {}),
    action && /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("a", { href: action.href, target: action.target, className: "btn btn-primary btn-sm h-auto px-3 py-2 text-sm font-medium", children: action.label }),
    items.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "dropdown dropdown-end md:hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("div", { tabIndex: 0, role: "button", "aria-label": menuLabel, className: "btn btn-ghost btn-square", children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("svg", { className: "h-6 w-6", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "none", children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("path", { stroke: "currentColor", strokeLinecap: "round", strokeWidth: "2", d: "M5 7h14M5 12h14M5 17h14" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("ul", { tabIndex: 0, className: "dropdown-content menu z-10 mt-3 w-64 rounded-box border border-base-300 bg-base-100 p-2 shadow", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("li", { children: item.children ? /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)(import_jsx_runtime51.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("span", { className: "menu-title", children: item.label }),
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("ul", { children: item.children.map((child) => /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("a", { href: child.href, children: child.label }) }, child.href)) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("a", { href: item.href, children: item.label }) }, item.label)) })
    ] })
  ] })
] });

// src/components/menu/InlineMenu.tsx
var import_react6 = __toESM(require("react"), 1);
var import_jsx_runtime52 = require("react/jsx-runtime");
var InlineMenu = ({ brand, brandHref = "/", links = [], separator = "/", className }) => /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: cx("flex flex-wrap items-center justify-between gap-y-2", className), children: [
  /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("a", { href: brandHref, className: "font-semibold text-base-content", children: brand }),
  links.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("nav", { className: "flex gap-1 text-base-content/70", children: links.map((link, index) => /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)(import_react6.default.Fragment, { children: [
    index > 0 && /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("span", { "aria-hidden": "true", children: separator }),
    /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("a", { href: link.href, className: "link link-hover hover:text-base-content", children: link.label })
  ] }, link.href)) })
] });

// src/components/menu/NavGroups.tsx
var import_jsx_runtime53 = require("react/jsx-runtime");
var NavGroups = ({
  title,
  groups,
  current,
  filter = true,
  filterPlaceholder = "Filtrar\u2026",
  filterId = "nav-filter",
  open = false
}) => /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("details", { open, className: "collapse collapse-plus mb-8 rounded-box border border-base-300", children: [
  /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("summary", { className: "collapse-title px-4 py-2 font-medium", children: title }),
  /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("div", { className: "collapse-content px-4 text-sm", children: [
    filter && /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("input", { type: "search", id: filterId, placeholder: filterPlaceholder, "aria-label": filterPlaceholder, className: "input input-sm mt-2 w-full" }),
    groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("section", { "data-nav-group": true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("h4", { className: "mb-1 mt-4 text-xs font-medium text-base-content/60", children: group.label }),
      /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("ul", { className: "menu w-full p-0", children: group.links.map((link) => {
        const active = current !== void 0 && (current === link.id || current === link.href);
        return /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("li", { "data-nav-item": true, children: /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("a", { href: link.href, "aria-current": active ? "page" : void 0, className: active ? "menu-active" : void 0, children: link.label }) }, link.href);
      }) })
    ] }, group.label))
  ] })
] });

// src/components/status/levels.ts
var STATUS_LEVELS = {
  operational: { label: "Operacional", text: "text-success", solid: "bg-success", soft: "bg-success/10 border-success/30", icon: "check", rank: 0 },
  maintenance: { label: "Em manuten\xE7\xE3o", text: "text-info", solid: "bg-info", soft: "bg-info/10 border-info/30", icon: "tools", rank: 1 },
  degraded: { label: "Instabilidade breve", text: "text-warning", solid: "bg-warning", soft: "bg-warning/10 border-warning/30", icon: "exclamation", rank: 2 },
  partial: { label: "Indisponibilidade parcial", text: "text-orange-600 dark:text-orange-400", solid: "bg-orange-500", soft: "bg-orange-500/10 border-orange-500/30", icon: "exclamation", rank: 3 },
  major: { label: "Fora do ar", text: "text-error", solid: "bg-error", soft: "bg-error/10 border-error/30", icon: "times", rank: 4 },
  unknown: { label: "Desconhecido", text: "text-base-content/60", solid: "bg-base-content/30", soft: "bg-base-200 border-base-300", icon: "question", rank: -1 }
};
var worstLevel = (levels) => levels.reduce((a, b) => STATUS_LEVELS[b].rank > STATUS_LEVELS[a].rank ? b : a, "operational");

// src/components/status/StatusBadge.tsx
var import_jsx_runtime54 = require("react/jsx-runtime");
var StatusBadge = ({ level, label, className }) => {
  const style = STATUS_LEVELS[level];
  return /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { className: cx("inline-flex items-center gap-2 text-sm font-medium", style.text, className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: cx("h-2 w-2 rounded-full", style.solid), "aria-hidden": "true" }),
    label ?? style.label
  ] });
};
var StatusIndicator = ({ level, label, href, className }) => {
  const style = STATUS_LEVELS[level];
  const classes = cx(
    "inline-flex items-center gap-2 rounded-box border border-current px-3 py-2 text-lg font-medium",
    level === "operational" ? "text-base-content/70" : style.text,
    href && "transition hover:opacity-80",
    className
  );
  const content = /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(import_jsx_runtime54.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(Icon, { name: style.icon, "aria-hidden": "true" }),
    label ?? style.label
  ] });
  return href ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("a", { href, className: classes, children: content }) : /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: classes, children: content });
};

// src/components/status/UptimeBar.tsx
var import_jsx_runtime55 = require("react/jsx-runtime");
var UptimeBar = ({ days, summary, startLabel, endLabel = "Hoje", ariaLabel }) => /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)("div", { children: [
  /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("div", { className: "flex h-8 gap-px", role: "img", "aria-label": ariaLabel ?? `Hist\xF3rico de ${days.length} dias`, children: days.map((day, index) => /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("div", { className: cx("flex-1 rounded-sm", STATUS_LEVELS[day.level].solid), title: day.title }, index)) }),
  /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)("div", { className: "mt-2 flex justify-between text-xs text-base-content/60", children: [
    /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("span", { children: startLabel ?? `${days.length} dias atr\xE1s` }),
    summary && /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("span", { children: summary }),
    /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("span", { children: endLabel })
  ] })
] });

// src/components/status/StatusServices.tsx
var import_jsx_runtime56 = require("react/jsx-runtime");
var StatusServiceRow = ({ name, level, uptime }) => /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "px-5 py-4", children: [
  /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: cx("flex items-center justify-between gap-4", uptime && "mb-3"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("h3", { className: "font-medium", children: name }),
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(StatusBadge, { level })
  ] }),
  uptime && /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(UptimeBar, { ...uptime })
] });
var StatusServices = ({ title = "Servi\xE7os", services }) => /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("section", { "aria-label": typeof title === "string" ? title : void 0, children: [
  title && /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("h2", { className: "mb-3 text-lg font-medium", children: title }),
  /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("div", { className: "divide-y divide-base-300 rounded-box border border-base-300 bg-base-100", children: services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(StatusServiceRow, { ...service }, service.name)) })
] });

// src/components/status/StatusOverall.tsx
var import_jsx_runtime57 = require("react/jsx-runtime");
var HEADLINES = {
  operational: "Todos os sistemas operacionais",
  maintenance: "Manuten\xE7\xE3o em andamento",
  degraded: "Instabilidade breve em alguns sistemas",
  partial: "Indisponibilidade parcial em alguns sistemas",
  major: "H\xE1 sistemas fora do ar",
  unknown: "Status indispon\xEDvel"
};
var StatusOverall = ({ level, title, description }) => {
  const style = STATUS_LEVELS[level];
  return /* @__PURE__ */ (0, import_jsx_runtime57.jsxs)("div", { role: "status", className: cx("flex items-center gap-4 rounded-box border p-5", style.soft), children: [
    /* @__PURE__ */ (0, import_jsx_runtime57.jsx)("span", { className: cx("flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg", style.text), "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(Icon, { name: style.icon, size: 28 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime57.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime57.jsx)("h2", { className: "text-lg font-medium", children: title ?? HEADLINES[level] }),
      description && /* @__PURE__ */ (0, import_jsx_runtime57.jsx)("p", { className: "text-sm text-base-content/70", children: description })
    ] })
  ] });
};

// src/components/status/IncidentCard.tsx
var import_jsx_runtime58 = require("react/jsx-runtime");
var IncidentCard = ({ incident, defaultOpen = false, postmortemLabel = "Ler o postmortem" }) => {
  const services = incident.services ?? [];
  return /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)("details", { open: defaultOpen, className: "collapse collapse-arrow rounded-box border border-base-300 bg-base-100", children: [
    /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)("summary", { className: "collapse-title p-5 pr-12", children: [
      /* @__PURE__ */ (0, import_jsx_runtime58.jsx)("h3", { className: "font-medium", children: incident.title }),
      /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)("p", { className: "mt-1 text-sm text-base-content/70", children: [
        incident.date,
        " \xB7 ",
        /* @__PURE__ */ (0, import_jsx_runtime58.jsx)("span", { className: incident.resolved ? "text-success" : "text-warning", children: incident.stage })
      ] }),
      (services.length > 0 || incident.impact) && /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)("p", { className: "mt-1 text-sm text-base-content/70", children: [
        services.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)(import_jsx_runtime58.Fragment, { children: [
          "Afeta: ",
          services.join(", ")
        ] }),
        services.length > 0 && incident.impact && " \xB7 ",
        incident.impact && /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)(import_jsx_runtime58.Fragment, { children: [
          "Impacto: ",
          /* @__PURE__ */ (0, import_jsx_runtime58.jsx)("span", { className: STATUS_LEVELS[incident.impact].text, children: STATUS_LEVELS[incident.impact].label })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)("div", { className: "collapse-content p-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime58.jsx)("ol", { className: "space-y-4 border-t border-base-300 px-5 py-4", children: incident.updates.map((update, index) => /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)("li", { className: "flex gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime58.jsx)("time", { dateTime: update.datetime, className: "w-12 shrink-0 pt-0.5 text-sm tabular-nums text-base-content/70", children: update.time }),
        /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)("p", { className: "text-sm text-base-content/80", children: [
          /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)("strong", { className: "font-medium text-base-content", children: [
            update.stage,
            "."
          ] }),
          " ",
          update.message
        ] })
      ] }, index)) }),
      incident.postmortem && /* @__PURE__ */ (0, import_jsx_runtime58.jsx)("div", { className: "border-t border-base-300 px-5 py-3", children: /* @__PURE__ */ (0, import_jsx_runtime58.jsx)("a", { href: incident.postmortem, target: "_blank", rel: "noopener noreferrer", className: "link text-sm font-medium", children: postmortemLabel }) })
    ] })
  ] });
};
var IncidentHistory = ({
  title,
  incidents,
  moreHref,
  moreLabel = "Ver todos os incidentes",
  empty = "Nenhum incidente registrado.",
  openFirst = true
}) => /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)("section", { children: [
  /* @__PURE__ */ (0, import_jsx_runtime58.jsxs)("div", { className: "mb-3 flex items-baseline justify-between gap-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime58.jsx)("h2", { className: "text-lg font-medium", children: title }),
    moreHref && /* @__PURE__ */ (0, import_jsx_runtime58.jsx)("a", { href: moreHref, className: "link text-sm font-medium text-base-content/80", children: moreLabel })
  ] }),
  incidents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime58.jsx)("p", { className: cx("rounded-box border border-base-300 bg-base-100 p-5 text-sm text-base-content/70"), children: empty }) : /* @__PURE__ */ (0, import_jsx_runtime58.jsx)("div", { className: "space-y-3", children: incidents.map((incident, index) => /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(IncidentCard, { incident, defaultOpen: openFirst && index === 0 }, incident.id)) })
] });

// src/components/post/PostLink.tsx
var import_jsx_runtime59 = require("react/jsx-runtime");
var PostLink = ({ title, href, summary, tags = [], maxTags = 3 }) => /* @__PURE__ */ (0, import_jsx_runtime59.jsx)("a", { href, className: "group flex flex-nowrap py-2 text-base-content/70 transition-colors hover:text-base-content", children: /* @__PURE__ */ (0, import_jsx_runtime59.jsxs)("div", { className: "flex flex-1 flex-col truncate", children: [
  /* @__PURE__ */ (0, import_jsx_runtime59.jsxs)("div", { className: "font-medium text-base-content", children: [
    title,
    tags.slice(0, maxTags).map((tag) => /* @__PURE__ */ (0, import_jsx_runtime59.jsx)("span", { className: "badge badge-sm badge-soft ml-2 align-middle", children: tag }, tag)),
    tags.length > maxTags && /* @__PURE__ */ (0, import_jsx_runtime59.jsx)("span", { className: "badge badge-sm badge-soft ml-2 align-middle", children: "\u2026" })
  ] }),
  summary && /* @__PURE__ */ (0, import_jsx_runtime59.jsx)("div", { className: "text-sm", children: summary })
] }) });

// src/components/navigation/BackToTop.tsx
var import_jsx_runtime60 = require("react/jsx-runtime");
var BackToTop = ({ label = "Voltar ao topo", href = "#top", id = "back-to-top", className }) => /* @__PURE__ */ (0, import_jsx_runtime60.jsxs)("a", { id, href, className: cx("btn btn-outline btn-sm gap-2 font-normal", className), children: [
  /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(Icon, { name: "arrow-up", size: 12 }),
  label
] });

// src/components/layout/site/SiteShell.tsx
var import_jsx_runtime61 = require("react/jsx-runtime");
var SiteShell = ({ children, header, footerColumns = [], footerSocials, footerAside, footer }) => /* @__PURE__ */ (0, import_jsx_runtime61.jsxs)("div", { className: "flex min-h-screen flex-col bg-base-100 text-base-content", children: [
  /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(SiteHeader, { ...header }),
  /* @__PURE__ */ (0, import_jsx_runtime61.jsx)("main", { className: "flex-1", children }),
  footer ?? /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(
    FooterColumns,
    {
      brand: header.brand,
      logo: header.logo ?? void 0,
      columns: footerColumns,
      socials: footerSocials,
      aside: footerAside,
      width: "site",
      background: "base",
      borderless: true
    }
  )
] });

// src/components/layout/status/StatusShell.tsx
var import_jsx_runtime62 = require("react/jsx-runtime");
var StatusShell = ({ children, brand, brandHref = "/", tagline = "Status do sistema", note }) => /* @__PURE__ */ (0, import_jsx_runtime62.jsxs)("div", { className: "flex min-h-screen flex-col bg-base-100 text-base-content", children: [
  /* @__PURE__ */ (0, import_jsx_runtime62.jsx)("header", { className: "border-b border-base-300", children: /* @__PURE__ */ (0, import_jsx_runtime62.jsxs)(Container, { size: "md", className: "flex items-center justify-between gap-4 py-4", children: [
    /* @__PURE__ */ (0, import_jsx_runtime62.jsxs)("a", { href: brandHref, className: "flex items-center gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(Icon, { name: "duck", className: "h-8 w-auto -scale-x-100" }),
      /* @__PURE__ */ (0, import_jsx_runtime62.jsx)("span", { className: "text-xl font-semibold", children: brand })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime62.jsxs)("div", { className: "flex items-center gap-2", children: [
      tagline && /* @__PURE__ */ (0, import_jsx_runtime62.jsx)("span", { className: "hidden text-sm text-base-content/70 sm:inline", children: tagline }),
      /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(ThemeToggle, {})
    ] })
  ] }) }),
  /* @__PURE__ */ (0, import_jsx_runtime62.jsx)("main", { className: "flex-1 py-16 sm:py-20", children: /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(Container, { size: "md", className: "space-y-8", children }) }),
  note && /* @__PURE__ */ (0, import_jsx_runtime62.jsx)("footer", { className: "pb-10", children: /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(Container, { size: "md", className: "text-xs text-base-content/60", children: note }) })
] });

// src/components/layout/blog/BlogShell.tsx
var import_jsx_runtime63 = require("react/jsx-runtime");
var BLOG_SOCIALS = [
  { icon: "github", href: "https://github.com/username", label: "GitHub" },
  { icon: "mastodon", href: "https://mastodon.social/@username", label: "Mastodon" },
  { icon: "rss", href: "/feed.xml", label: "RSS" }
];
var BlogShell = ({
  children,
  brand,
  links,
  socials = brand ? void 0 : BLOG_SOCIALS,
  footerNote,
  themeSwitcher = false
}) => /* @__PURE__ */ (0, import_jsx_runtime63.jsxs)(
  PageShell,
  {
    menu: false,
    footer: /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(
      Footer,
      {
        brand,
        socials,
        note: footerNote,
        extra: themeSwitcher ? /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(ThemeSwitcher, {}) : void 0,
        width: brand ? "sm" : "md",
        contained: true,
        borderless: true
      }
    ),
    children: [
      brand && /* @__PURE__ */ (0, import_jsx_runtime63.jsx)("header", { className: "py-5", children: /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(Container, { size: "sm", children: /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(InlineMenu, { brand, links }) }) }),
      children
    ]
  }
);

// src/components/card/CardShowcase.tsx
var import_jsx_runtime64 = require("react/jsx-runtime");
var CardShowcase = ({ title, items }) => /* @__PURE__ */ (0, import_jsx_runtime64.jsxs)(Section, { children: [
  title && /* @__PURE__ */ (0, import_jsx_runtime64.jsx)("h2", { className: cx("mb-12 sm:mb-16", TEXT.heading), children: title }),
  /* @__PURE__ */ (0, import_jsx_runtime64.jsx)("div", { className: "grid grid-cols-1 gap-x-20 gap-y-12 text-center sm:grid-cols-2 lg:grid-cols-3", children: items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime64.jsxs)("div", { className: "flex flex-col items-center gap-4", children: [
    item.tag && /* @__PURE__ */ (0, import_jsx_runtime64.jsx)("span", { className: "badge badge-soft", children: item.tag }),
    /* @__PURE__ */ (0, import_jsx_runtime64.jsx)("h3", { className: "text-2xl font-medium tracking-tight", children: item.title }),
    /* @__PURE__ */ (0, import_jsx_runtime64.jsx)("p", { className: TEXT.body, children: item.description }),
    item.action && /* @__PURE__ */ (0, import_jsx_runtime64.jsxs)("a", { href: item.action.href, className: "btn btn-primary font-medium", children: [
      item.action.label,
      /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(Icon, { name: "arrow-left", size: 12, className: "rotate-180" })
    ] })
  ] }, index)) })
] });
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ACTION,
  AccordionList,
  AnnouncementTopFixed,
  AuthLogin,
  AuthTicket,
  BackLink,
  BackToTop,
  BannerBackground,
  BannerBox,
  BannerCta,
  BannerHeading,
  BannerHero,
  BannerNewsletter,
  BannerPhoto,
  BannerSplit,
  BlogShell,
  Button,
  CONTAINER,
  CardColumns,
  CardGrid,
  CardLinkColumns,
  CardProfile,
  CardShowcase,
  ChatThread,
  Classic,
  ContactCards,
  Container,
  ContentSplit,
  FeatureGrid,
  Footer,
  FooterColumns,
  FormSplit,
  Html,
  Icon,
  IncidentCard,
  IncidentHistory,
  InlineMenu,
  Marker,
  MediaSplit,
  NavGroups,
  OUTLINE,
  PageShell,
  PhotoFigure,
  PostBody,
  PostCard,
  PostHeader,
  PostLink,
  PostList,
  PricingTable,
  SECTION,
  STATUS_LEVELS,
  SURFACE,
  Section,
  SectionHeader,
  SidebarCollapsable,
  SidebarIcon,
  SiteHeader,
  SiteShell,
  StatusBadge,
  StatusIndicator,
  StatusOverall,
  StatusServiceRow,
  StatusServices,
  StatusShell,
  TECH_ICONS,
  TEXT,
  THEME_SCRIPT,
  Tag,
  TeamGrid,
  TechGrid,
  TechSection,
  Testimonials,
  ThemeSwitcher,
  ThemeToggle,
  TicketHeader,
  TypographDivider,
  UptimeBar,
  buttonClassName,
  contactItems,
  worstLevel
});

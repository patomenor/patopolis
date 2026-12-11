// src/components/types.ts
var cx = (...classes) => classes.filter(Boolean).join(" ");

// src/components/announcement/AnnouncementTopFixed.tsx
import { jsx, jsxs } from "react/jsx-runtime";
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
var AnnouncementTopFixed = ({ text, link, linkText, color = "neutral" }) => /* @__PURE__ */ jsxs("div", { className: cx("px-4 py-3 text-center text-sm font-medium", COLORS[color]), children: [
  text,
  " ",
  /* @__PURE__ */ jsx("a", { href: link, className: "link", children: linkText })
] });

// src/components/auth/AuthLogin.tsx
import { FaArrowRight, FaGithub, FaGoogle } from "react-icons/fa";

// src/components/form/Button.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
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
}) => /* @__PURE__ */ jsx2("button", { type, className: cx(buttonClassName({ color, variant, size, block }), className), ...props, children: children ?? label });

// src/components/typograph/TypographDivider.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
var TypographDivider = ({ text, vertical = false, className }) => /* @__PURE__ */ jsx3("div", { className: cx("divider", vertical && "divider-horizontal", className), children: text });

// src/components/auth/AuthLogin.tsx
import { Fragment, jsx as jsx4, jsxs as jsxs2 } from "react/jsx-runtime";
var AuthLogin = ({ text, social = true }) => /* @__PURE__ */ jsx4("div", { className: "flex min-h-screen items-center justify-center bg-base-200 p-4", children: /* @__PURE__ */ jsx4("div", { className: "card w-full max-w-md bg-base-100 shadow", children: /* @__PURE__ */ jsxs2("form", { className: "card-body", onSubmit: (e) => e.preventDefault(), children: [
  /* @__PURE__ */ jsx4("h1", { className: "card-title justify-center text-2xl", children: text }),
  /* @__PURE__ */ jsxs2("fieldset", { className: "fieldset", children: [
    /* @__PURE__ */ jsx4("label", { htmlFor: "email", className: "label", children: "E-mail" }),
    /* @__PURE__ */ jsx4("input", { id: "email", type: "email", autoComplete: "email", className: "input w-full" }),
    /* @__PURE__ */ jsx4("label", { htmlFor: "password", className: "label", children: "Password" }),
    /* @__PURE__ */ jsx4("input", { id: "password", type: "password", autoComplete: "current-password", className: "input w-full" })
  ] }),
  /* @__PURE__ */ jsxs2(Button, { type: "submit", color: "primary", block: true, className: "mt-2", children: [
    "Login ",
    /* @__PURE__ */ jsx4(FaArrowRight, {})
  ] }),
  social && /* @__PURE__ */ jsxs2(Fragment, { children: [
    /* @__PURE__ */ jsx4(TypographDivider, { text: "or" }),
    /* @__PURE__ */ jsxs2(Button, { block: true, variant: "outline", children: [
      /* @__PURE__ */ jsx4(FaGoogle, {}),
      " Google"
    ] }),
    /* @__PURE__ */ jsxs2(Button, { block: true, variant: "outline", children: [
      /* @__PURE__ */ jsx4(FaGithub, {}),
      " Github"
    ] })
  ] })
] }) }) });

// src/components/auth/AuthTicket.tsx
import { FaArrowRight as FaArrowRight2 } from "react-icons/fa";
import { jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";
var AuthTicket = ({ text }) => /* @__PURE__ */ jsx5("div", { className: "flex min-h-screen items-center justify-center bg-base-200 p-4", children: /* @__PURE__ */ jsx5("div", { className: "card w-full max-w-md bg-base-100 shadow", children: /* @__PURE__ */ jsxs3("form", { className: "card-body", onSubmit: (e) => e.preventDefault(), children: [
  /* @__PURE__ */ jsx5("h1", { className: "card-title justify-center text-2xl", children: text }),
  /* @__PURE__ */ jsxs3("fieldset", { className: "fieldset", children: [
    /* @__PURE__ */ jsx5("label", { htmlFor: "ticket-id", className: "label", children: "ID" }),
    /* @__PURE__ */ jsx5("input", { id: "ticket-id", type: "text", className: "input w-full" }),
    /* @__PURE__ */ jsx5("label", { htmlFor: "ticket-number", className: "label", children: "Ticket number" }),
    /* @__PURE__ */ jsx5("input", { id: "ticket-number", type: "text", className: "input w-full" })
  ] }),
  /* @__PURE__ */ jsxs3(Button, { type: "submit", color: "primary", block: true, className: "mt-2", children: [
    "Find ",
    /* @__PURE__ */ jsx5(FaArrowRight2, {})
  ] })
] }) }) });

// src/components/banner/shared.tsx
import { jsx as jsx6, jsxs as jsxs4 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx6("div", { className: cx("flex flex-wrap gap-3", className), children: actions.map((action, index) => {
    const color = action.color ?? (index === 0 && !isSolidTone(tone) ? "primary" : void 0);
    const variant = action.variant ?? (index === 0 ? "solid" : isSolidTone(tone) ? "outline" : "ghost");
    return /* @__PURE__ */ jsxs4(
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
  return /* @__PURE__ */ jsxs4("p", { className: "mb-6 inline-flex items-center gap-2 rounded-full bg-base-content/5 py-1 pl-1 pr-4 text-sm", children: [
    badge && /* @__PURE__ */ jsx6("span", { className: "badge badge-primary", children: badge }),
    text
  ] });
};

// src/components/banner/BannerBackground.tsx
import { jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";
var BannerBackground = ({ title, description, actions, img, badge, announcement }) => /* @__PURE__ */ jsxs5("section", { className: "hero min-h-[28rem]", style: { backgroundImage: `url(${img})` }, children: [
  /* @__PURE__ */ jsx7("div", { className: "hero-overlay bg-neutral/70" }),
  /* @__PURE__ */ jsx7("div", { className: "hero-content max-w-screen-lg py-16 text-center text-neutral-content", children: /* @__PURE__ */ jsxs5("div", { className: "max-w-3xl", children: [
    /* @__PURE__ */ jsx7(BannerEyebrow, { badge, text: announcement }),
    /* @__PURE__ */ jsx7("h1", { className: "text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl", children: title }),
    description && /* @__PURE__ */ jsx7("p", { className: "mt-6 text-lg opacity-80", children: description }),
    /* @__PURE__ */ jsx7(BannerActions, { actions, tone: "neutral", className: "mt-8 justify-center" })
  ] }) })
] });

// src/components/banner/BannerCta.tsx
import { jsx as jsx8, jsxs as jsxs6 } from "react/jsx-runtime";
var BannerCta = ({ title, description, actions, tone = "primary" }) => /* @__PURE__ */ jsx8("section", { className: "px-4 py-12", children: /* @__PURE__ */ jsxs6(
  "div",
  {
    className: cx(
      "mx-auto flex max-w-screen-lg flex-col items-center gap-6 rounded-box p-8 text-center md:flex-row md:p-12 md:text-left",
      TONES[tone]
    ),
    children: [
      /* @__PURE__ */ jsxs6("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsx8("h2", { className: "text-2xl font-medium tracking-tight sm:text-3xl", children: title }),
        description && /* @__PURE__ */ jsx8("p", { className: "mt-2 opacity-80", children: description })
      ] }),
      /* @__PURE__ */ jsx8(BannerActions, { actions, tone, className: "justify-center" })
    ]
  }
) });

// src/components/banner/BannerHero.tsx
import { jsx as jsx9, jsxs as jsxs7 } from "react/jsx-runtime";
var BannerHero = ({
  title,
  description,
  actions,
  badge,
  announcement,
  tone = "base",
  align = "center"
}) => /* @__PURE__ */ jsx9("section", { className: cx("hero py-16 sm:py-20", TONES[tone]), children: /* @__PURE__ */ jsx9("div", { className: cx("hero-content w-full max-w-screen-lg", align === "center" ? "text-center" : "justify-start text-left"), children: /* @__PURE__ */ jsxs7("div", { className: "max-w-3xl", children: [
  /* @__PURE__ */ jsx9(BannerEyebrow, { badge, text: announcement }),
  /* @__PURE__ */ jsx9("h1", { className: "text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl", children: title }),
  description && /* @__PURE__ */ jsx9("p", { className: "mt-6 text-lg opacity-80", children: description }),
  /* @__PURE__ */ jsx9(BannerActions, { actions, tone, className: cx("mt-8", align === "center" && "justify-center") })
] }) }) });

// src/components/banner/BannerNewsletter.tsx
import { FaEnvelope } from "react-icons/fa";
import { jsx as jsx10, jsxs as jsxs8 } from "react/jsx-runtime";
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
}) => /* @__PURE__ */ jsx10("section", { className: cx("hero py-16 sm:py-20", TONES[tone]), children: /* @__PURE__ */ jsx10("div", { className: "hero-content w-full max-w-screen-lg text-center", children: /* @__PURE__ */ jsxs8("div", { className: "w-full max-w-3xl", children: [
  /* @__PURE__ */ jsx10(BannerEyebrow, { badge, text: announcement }),
  /* @__PURE__ */ jsx10("h2", { className: "text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl", children: title }),
  description && /* @__PURE__ */ jsx10("p", { className: "mt-6 text-lg opacity-80", children: description }),
  /* @__PURE__ */ jsxs8(
    "form",
    {
      className: "join mx-auto mt-8 flex w-full max-w-md",
      onSubmit: (e) => {
        e.preventDefault();
        onSubmit?.(String(new FormData(e.currentTarget).get("email") ?? ""));
      },
      children: [
        /* @__PURE__ */ jsxs8("label", { className: "input join-item w-full text-base-content", children: [
          /* @__PURE__ */ jsx10(FaEnvelope, { className: "opacity-50" }),
          /* @__PURE__ */ jsx10("span", { className: "sr-only", children: "E-mail" }),
          /* @__PURE__ */ jsx10("input", { name: "email", type: "email", placeholder, required: true })
        ] }),
        /* @__PURE__ */ jsx10("button", { type: "submit", className: "btn btn-primary join-item", children: buttonText })
      ]
    }
  ),
  note && /* @__PURE__ */ jsx10("p", { className: "mt-3 text-xs opacity-60", children: note })
] }) }) });

// src/components/banner/BannerSplit.tsx
import { jsx as jsx11, jsxs as jsxs9 } from "react/jsx-runtime";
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
}) => /* @__PURE__ */ jsx11("section", { className: cx("hero py-16 sm:py-20", TONES[tone]), children: /* @__PURE__ */ jsxs9(
  "div",
  {
    className: cx(
      "hero-content w-full max-w-screen-xl flex-col gap-12",
      imgPosition === "end" ? "lg:flex-row" : "lg:flex-row-reverse"
    ),
    children: [
      /* @__PURE__ */ jsxs9("div", { className: "max-w-xl text-center lg:text-left", children: [
        /* @__PURE__ */ jsx11(BannerEyebrow, { badge, text: announcement }),
        /* @__PURE__ */ jsx11("h2", { className: "text-3xl font-medium tracking-tight sm:text-4xl lg:text-5xl", children: title }),
        description && /* @__PURE__ */ jsx11("p", { className: "mt-6 text-lg opacity-80", children: description }),
        /* @__PURE__ */ jsx11(BannerActions, { actions, tone, className: "mt-8 justify-center lg:justify-start" })
      ] }),
      /* @__PURE__ */ jsx11("img", { src: img, alt: imgAlt, className: "w-full max-w-xl rounded-box shadow-2xl" })
    ]
  }
) });

// src/components/card/CardProfile.tsx
import React from "react";

// src/components/card/linkSections.tsx
import { jsx as jsx12, jsxs as jsxs10 } from "react/jsx-runtime";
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
}) => /* @__PURE__ */ jsxs10("div", { className, children: [
  /* @__PURE__ */ jsx12("dt", { className: "text-sm font-medium", children: item.section }),
  /* @__PURE__ */ jsx12("dd", { className: "text-sm", children: /* @__PURE__ */ jsx12("ul", { children: item.items.map((value) => /* @__PURE__ */ jsx12("li", { children: /* @__PURE__ */ jsx12("a", { href: toHref(value), className: "link link-primary link-hover", children: toLabel(value, maskEmail) }) }, value)) }) })
] });

// src/components/card/CardProfile.tsx
import { jsx as jsx13, jsxs as jsxs11 } from "react/jsx-runtime";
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
  const parsedLinks = links.map((item) => /* @__PURE__ */ jsx13(LinkSectionItem, { item, maskEmail, className: "py-2" }, item.section));
  const parsedfooterLinks = footerLinks.map((item, index) => /* @__PURE__ */ jsxs11(React.Fragment, { children: [
    index > 0 && separator,
    /* @__PURE__ */ jsx13("a", { href: item.url, className: "link", children: item.name })
  ] }, item.url));
  return /* @__PURE__ */ jsxs11("div", { className: "card w-72 bg-base-100 shadow", children: [
    /* @__PURE__ */ jsx13("figure", { className: "px-4 pt-4", children: /* @__PURE__ */ jsx13("img", { className: imgClassNames, src: img, alt: "" }) }),
    /* @__PURE__ */ jsxs11("div", { className: "card-body p-4", children: [
      /* @__PURE__ */ jsx13("p", { className: "text-sm", children: bio }),
      /* @__PURE__ */ jsx13("dl", { className: "divide-y divide-base-300 border-t border-base-300", children: parsedLinks }),
      /* @__PURE__ */ jsx13("div", { className: "text-center text-sm text-base-content/60", children: parsedfooterLinks })
    ] })
  ] });
};

// src/components/card/CardLinkColumns.tsx
import { Fragment as Fragment2, jsx as jsx14, jsxs as jsxs12 } from "react/jsx-runtime";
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
  const content = /* @__PURE__ */ jsxs12(Fragment2, { children: [
    title && /* @__PURE__ */ jsx14("h2", { className: "mb-4 text-lg font-medium", children: title }),
    /* @__PURE__ */ jsx14("dl", { className: cx("grid grid-cols-1 gap-6", COLUMNS[columns]), children: sections.map((item) => /* @__PURE__ */ jsx14(LinkSectionItem, { item, maskEmail }, item.section)) })
  ] });
  if (!card) return /* @__PURE__ */ jsx14("div", { children: content });
  return /* @__PURE__ */ jsx14("div", { className: "card bg-base-100 shadow", children: /* @__PURE__ */ jsx14("div", { className: "card-body", children: content }) });
};

// src/components/chat/ChatThread.tsx
import { jsx as jsx15, jsxs as jsxs13 } from "react/jsx-runtime";
var ChatThread = ({ messages }) => /* @__PURE__ */ jsx15("div", { children: messages.map((message, index) => /* @__PURE__ */ jsxs13("div", { className: message.own ? "chat chat-end" : "chat chat-start", children: [
  /* @__PURE__ */ jsxs13("div", { className: "chat-header", children: [
    message.author,
    " ",
    message.date && /* @__PURE__ */ jsx15("time", { className: "text-xs opacity-50", children: message.date })
  ] }),
  /* @__PURE__ */ jsx15("div", { className: message.own ? "chat-bubble chat-bubble-primary" : "chat-bubble", children: message.text })
] }, index)) });

// src/components/feature/FeatureGrid.tsx
import { FaGraduationCap } from "react-icons/fa";
import { jsx as jsx16, jsxs as jsxs14 } from "react/jsx-runtime";
var FeatureGrid = ({ img, title, description, items }) => /* @__PURE__ */ jsx16("section", { className: "bg-neutral text-neutral-content", children: /* @__PURE__ */ jsxs14("div", { className: "mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20 lg:max-w-7xl lg:px-8", children: [
  /* @__PURE__ */ jsxs14("div", { className: "grid gap-8 md:grid-cols-3", children: [
    /* @__PURE__ */ jsxs14("div", { className: "md:col-span-2", children: [
      /* @__PURE__ */ jsx16("h2", { className: "text-3xl font-medium tracking-tight sm:text-4xl", children: title }),
      /* @__PURE__ */ jsx16("p", { className: "mt-4 opacity-80", children: description })
    ] }),
    img && /* @__PURE__ */ jsx16("div", { className: "text-center", children: /* @__PURE__ */ jsx16("img", { className: "inline-block rounded-box", src: img, alt: "" }) })
  ] }),
  /* @__PURE__ */ jsx16("div", { className: "mt-8 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-2 md:gap-12 lg:grid-cols-3", children: items.map((item, index) => /* @__PURE__ */ jsxs14("div", { className: "flex items-start gap-4", children: [
    /* @__PURE__ */ jsx16("span", { className: "shrink-0 rounded-box bg-base-content/10 p-4 text-xl", children: item.icon ?? /* @__PURE__ */ jsx16(FaGraduationCap, {}) }),
    /* @__PURE__ */ jsxs14("div", { children: [
      /* @__PURE__ */ jsx16("h3", { className: "text-lg font-medium", children: item.title }),
      /* @__PURE__ */ jsx16("p", { className: "mt-1 text-sm opacity-80", children: item.description })
    ] })
  ] }, index)) })
] }) });

// src/components/icon/Icon.tsx
import { GiPlasticDuck } from "react-icons/gi";
import {
  FaSun,
  FaMoon,
  FaGithub as FaGithub2,
  FaInstagram,
  FaLinkedin,
  FaMastodon,
  FaWhatsapp,
  FaEnvelope as FaEnvelope2,
  FaGlobeAmericas,
  FaCheckCircle,
  FaTools,
  FaExclamationCircle,
  FaTimesCircle,
  FaQuestionCircle,
  FaArrowUp,
  FaArrowLeft,
  FaRss
} from "react-icons/fa";
import { FiMonitor } from "react-icons/fi";
import { jsx as jsx17 } from "react/jsx-runtime";
var icons = {
  sun: FaSun,
  moon: FaMoon,
  monitor: FiMonitor,
  duck: GiPlasticDuck,
  github: FaGithub2,
  instagram: FaInstagram,
  linkedin: FaLinkedin,
  mastodon: FaMastodon,
  whatsapp: FaWhatsapp,
  envelope: FaEnvelope2,
  globe: FaGlobeAmericas,
  check: FaCheckCircle,
  tools: FaTools,
  exclamation: FaExclamationCircle,
  times: FaTimesCircle,
  question: FaQuestionCircle,
  "arrow-up": FaArrowUp,
  "arrow-left": FaArrowLeft,
  rss: FaRss
};
function Icon({ name, className, size, ...rest }) {
  const IconComponent = icons[name];
  if (!IconComponent) return null;
  return /* @__PURE__ */ jsx17(IconComponent, { className, size, ...rest });
}

// src/components/footer/shared.tsx
import { jsx as jsx18, jsxs as jsxs15 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx18("nav", { className: "flex gap-1", children: socials.map((social) => /* @__PURE__ */ jsx18(
    "a",
    {
      href: social.href,
      "aria-label": social.label,
      title: social.label,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "btn btn-ghost btn-sm btn-square",
      children: /* @__PURE__ */ jsx18(Icon, { name: social.icon, size: 16 })
    },
    social.href
  )) });
};
var FooterCopyright = ({ year, brand }) => /* @__PURE__ */ jsxs15("p", { className: "opacity-60", children: [
  "\xA9 ",
  year,
  " ",
  brand
] });

// src/components/footer/Footer.tsx
import { jsx as jsx19, jsxs as jsxs16 } from "react/jsx-runtime";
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
}) => /* @__PURE__ */ jsx19("footer", { className: cx("bg-base-100 text-base-content", !contained && !borderless && FOOTER_LINE), children: /* @__PURE__ */ jsx19("div", { className: cx("mx-auto px-4", FOOTER_WIDTHS[width]), children: /* @__PURE__ */ jsxs16(
  "div",
  {
    className: cx(
      "flex flex-col items-center gap-4 py-6 text-sm",
      contained && !borderless && FOOTER_LINE,
      !center && "sm:flex-row sm:justify-between"
    ),
    children: [
      /* @__PURE__ */ jsxs16("div", { className: "flex flex-wrap items-center gap-x-2", children: [
        /* @__PURE__ */ jsx19(FooterCopyright, { year, brand }),
        note && /* @__PURE__ */ jsx19("span", { className: "opacity-60", children: note })
      ] }),
      links && links.length > 0 && /* @__PURE__ */ jsx19("nav", { className: "flex flex-wrap justify-center gap-x-6 gap-y-2", children: links.map((link) => /* @__PURE__ */ jsx19("a", { href: link.href, className: "link link-hover opacity-80", children: link.label }, link.href)) }),
      (socials?.length || extra) && /* @__PURE__ */ jsxs16("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx19(FooterSocials, { socials }),
        extra
      ] })
    ]
  }
) }) });

// src/components/footer/FooterColumns.tsx
import { jsx as jsx20, jsxs as jsxs17 } from "react/jsx-runtime";
var FooterColumns = ({
  logo = /* @__PURE__ */ jsx20(Icon, { name: "duck", size: 40, className: "text-primary" }),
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
  return /* @__PURE__ */ jsxs17(
    "footer",
    {
      className: cx(
        background === "muted" ? "bg-base-200" : "bg-base-100",
        "text-base-content",
        !contained && !borderless && FOOTER_LINE
      ),
      children: [
        /* @__PURE__ */ jsx20("div", { className: cx("mx-auto px-4", FOOTER_WIDTHS[width]), children: /* @__PURE__ */ jsxs17("div", { className: cx("footer gap-10 py-10 sm:footer-horizontal", contained && !borderless && FOOTER_LINE), children: [
          /* @__PURE__ */ jsxs17("aside", { className: "max-w-xs", children: [
            /* @__PURE__ */ jsxs17("a", { href: "/", className: "flex items-center gap-3", children: [
              logo,
              /* @__PURE__ */ jsx20("span", { className: "text-2xl font-semibold", children: brand })
            ] }),
            slogan && /* @__PURE__ */ jsx20("p", { className: "opacity-70", children: slogan }),
            aside && /* @__PURE__ */ jsx20("div", { className: "mt-6", children: aside })
          ] }),
          columns.map((column) => /* @__PURE__ */ jsxs17("nav", { children: [
            /* @__PURE__ */ jsx20("h6", { className: "footer-title", children: column.title }),
            column.links.map((link) => /* @__PURE__ */ jsx20("a", { href: link.href, className: "link link-hover", children: link.label }, link.href + link.label))
          ] }, column.title))
        ] }) }),
        /* @__PURE__ */ jsx20("div", { className: cx(!contained && FOOTER_LINE), children: /* @__PURE__ */ jsx20("div", { className: cx("mx-auto px-4", FOOTER_WIDTHS[width]), children: /* @__PURE__ */ jsxs17(
          "div",
          {
            className: cx(
              "flex flex-col items-center gap-4 py-4 text-sm sm:flex-row sm:justify-between",
              contained && FOOTER_LINE
            ),
            children: [
              /* @__PURE__ */ jsx20(FooterCopyright, { year, brand }),
              /* @__PURE__ */ jsx20(FooterSocials, { socials })
            ]
          }
        ) }) })
      ]
    }
  );
};

// src/components/marker/Marker.tsx
import { jsxs as jsxs18 } from "react/jsx-runtime";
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
}) => /* @__PURE__ */ jsxs18("span", { className: cx("badge", COLORS3[color], VARIANTS2[variant], SIZES2[size], className), children: [
  icon,
  text
] });

// src/components/marker/Tag.tsx
import { FaHashtag } from "react-icons/fa";
import { jsx as jsx21 } from "react/jsx-runtime";
var Tag = (props) => /* @__PURE__ */ jsx21(Marker, { icon: /* @__PURE__ */ jsx21(FaHashtag, {}), variant: "soft", ...props });

// src/components/menu/Classic.tsx
import { Fragment as Fragment3, jsx as jsx22, jsxs as jsxs19 } from "react/jsx-runtime";
var Classic = ({
  brand = "Patopolis",
  links,
  auth = true,
  user,
  onLogin,
  onLogout,
  onCreateAccount
}) => /* @__PURE__ */ jsxs19("header", { className: "navbar bg-base-100 border-b border-base-300 px-4", children: [
  /* @__PURE__ */ jsx22("div", { className: "flex-1", children: /* @__PURE__ */ jsx22("a", { href: "/", className: "text-xl font-semibold", children: brand }) }),
  links && links.length > 0 && /* @__PURE__ */ jsx22("ul", { className: "menu menu-horizontal px-1", children: links.map((link) => /* @__PURE__ */ jsx22("li", { children: /* @__PURE__ */ jsx22("a", { href: link.href, children: link.label }) }, link.href)) }),
  auth && /* @__PURE__ */ jsx22("div", { className: "flex items-center gap-2", children: user ? /* @__PURE__ */ jsxs19(Fragment3, { children: [
    /* @__PURE__ */ jsxs19("span", { className: "text-sm", children: [
      "Welcome, ",
      /* @__PURE__ */ jsx22("b", { children: user.name }),
      "!"
    ] }),
    /* @__PURE__ */ jsx22(Button, { size: "sm", variant: "ghost", onClick: onLogout, label: "Log out" })
  ] }) : /* @__PURE__ */ jsxs19(Fragment3, { children: [
    /* @__PURE__ */ jsx22(Button, { size: "sm", variant: "ghost", onClick: onLogin, label: "Log in" }),
    /* @__PURE__ */ jsx22(Button, { size: "sm", color: "primary", onClick: onCreateAccount, label: "Sign up" })
  ] }) })
] });

// src/components/navigation/BackLink.tsx
import { jsx as jsx23, jsxs as jsxs20 } from "react/jsx-runtime";
var BackLink = ({ href, label = "Voltar" }) => /* @__PURE__ */ jsxs20("a", { href, className: "btn btn-ghost btn-sm -ml-3 gap-2", children: [
  /* @__PURE__ */ jsx23(Icon, { name: "arrow-left", size: 12 }),
  label
] });

// src/components/page/PageShell.tsx
import React2 from "react";
import { jsx as jsx24, jsxs as jsxs21 } from "react/jsx-runtime";
var PageShell = ({ children, menu = true, links, auth = true, footer = /* @__PURE__ */ jsx24(Footer, {}) }) => {
  const [user, setUser] = React2.useState();
  return /* @__PURE__ */ jsxs21("div", { className: "flex min-h-screen flex-col bg-base-100 text-base-content", children: [
    menu && /* @__PURE__ */ jsx24(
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
    /* @__PURE__ */ jsx24("main", { className: "flex-1", children }),
    footer
  ] });
};

// src/components/post/PostBody.tsx
import { jsx as jsx25 } from "react/jsx-runtime";
var PostBody = ({ children, serif = true }) => /* @__PURE__ */ jsx25("div", { className: cx("space-y-6 tracking-wide", serif && "font-serif"), children });

// src/components/post/PostCard.tsx
import { jsx as jsx26, jsxs as jsxs22 } from "react/jsx-runtime";
var PostCard = ({ title, href, date, excerpt, tags }) => /* @__PURE__ */ jsx26("article", { className: "card bg-base-200", children: /* @__PURE__ */ jsxs22("div", { className: "card-body", children: [
  date && /* @__PURE__ */ jsx26("p", { className: "text-sm opacity-60", children: date }),
  /* @__PURE__ */ jsx26("h2", { className: "card-title", children: /* @__PURE__ */ jsx26("a", { href, className: "link link-hover", children: title }) }),
  excerpt && /* @__PURE__ */ jsx26("p", { className: "opacity-80", children: excerpt }),
  tags && tags.length > 0 && /* @__PURE__ */ jsx26("div", { className: "flex flex-wrap gap-2", children: tags.map((tag) => /* @__PURE__ */ jsx26(Tag, { text: tag }, tag)) })
] }) });

// src/components/post/PostHeader.tsx
import { jsx as jsx27, jsxs as jsxs23 } from "react/jsx-runtime";
var PostHeader = ({ title, date, subtitle, meta, align = "center", size = "lg" }) => /* @__PURE__ */ jsxs23("header", { className: cx("space-y-1", align === "center" && "text-center"), children: [
  (meta ?? date) && /* @__PURE__ */ jsx27("p", { className: "text-sm text-base-content/70", children: meta ?? date }),
  /* @__PURE__ */ jsx27("h1", { className: cx("font-medium tracking-tight", size === "lg" ? "text-3xl sm:text-5xl" : "text-2xl"), children: title }),
  subtitle && /* @__PURE__ */ jsx27("p", { className: "mt-4 text-lg text-base-content/70", children: subtitle })
] });

// src/components/post/PostList.tsx
import { jsx as jsx28 } from "react/jsx-runtime";
var PostList = ({ posts, emptyText = "Nenhum post ainda." }) => {
  if (posts.length === 0) return /* @__PURE__ */ jsx28("p", { className: "opacity-60", children: emptyText });
  return /* @__PURE__ */ jsx28("div", { className: "space-y-4", children: posts.map((post) => /* @__PURE__ */ jsx28(PostCard, { ...post }, post.href + post.title)) });
};

// src/components/sidebar/SidebarCollapsable.tsx
import { useState } from "react";
import {
  FiBarChart,
  FiChevronsRight,
  FiDollarSign,
  FiHome,
  FiMonitor as FiMonitor2,
  FiShoppingCart,
  FiTag,
  FiUsers
} from "react-icons/fi";
import { jsx as jsx29, jsxs as jsxs24 } from "react/jsx-runtime";
var DEFAULT_ITEMS = [
  { title: "Dashboard", icon: FiHome },
  { title: "Sales", icon: FiDollarSign, notifs: 3 },
  { title: "View Site", icon: FiMonitor2 },
  { title: "Products", icon: FiShoppingCart },
  { title: "Tags", icon: FiTag },
  { title: "Analytics", icon: FiBarChart },
  { title: "Members", icon: FiUsers }
];
var SidebarCollapsable = ({
  title = "Patopolis",
  subtitle = "Pro Plan",
  items = DEFAULT_ITEMS,
  defaultOpen = false,
  onSelect
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const [selected, setSelected] = useState(items[0]?.title);
  return /* @__PURE__ */ jsxs24(
    "nav",
    {
      className: cx(
        "sticky top-0 flex h-screen shrink-0 flex-col border-r border-base-300 bg-base-100 transition-[width] duration-200",
        open ? "w-56" : "w-16"
      ),
      children: [
        /* @__PURE__ */ jsxs24("div", { className: "flex items-center gap-2 border-b border-base-300 p-3", children: [
          /* @__PURE__ */ jsx29("div", { className: "grid size-10 shrink-0 place-content-center rounded-box bg-primary font-bold text-primary-content", children: title.charAt(0) }),
          open && /* @__PURE__ */ jsxs24("div", { className: "overflow-hidden whitespace-nowrap", children: [
            /* @__PURE__ */ jsx29("span", { className: "block text-xs font-semibold", children: title }),
            /* @__PURE__ */ jsx29("span", { className: "block text-xs opacity-60", children: subtitle })
          ] })
        ] }),
        /* @__PURE__ */ jsx29("ul", { className: "menu w-full flex-1 flex-nowrap gap-1 p-2", children: items.map(({ title: itemTitle, icon: Icon2, notifs }) => /* @__PURE__ */ jsx29("li", { children: /* @__PURE__ */ jsxs24(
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
              /* @__PURE__ */ jsx29(Icon2, { className: "size-5 shrink-0" }),
              open && /* @__PURE__ */ jsx29("span", { className: "flex-1 truncate text-left text-xs font-medium", children: itemTitle }),
              open && notifs ? /* @__PURE__ */ jsx29("span", { className: "badge badge-primary badge-sm", children: notifs }) : null
            ]
          }
        ) }, itemTitle)) }),
        /* @__PURE__ */ jsx29(
          "button",
          {
            type: "button",
            "aria-label": open ? "Recolher" : "Expandir",
            "aria-expanded": open,
            className: "btn btn-ghost rounded-none border-t border-base-300",
            onClick: () => setOpen((v) => !v),
            children: /* @__PURE__ */ jsx29(FiChevronsRight, { className: cx("size-5 transition-transform", open && "rotate-180") })
          }
        )
      ]
    }
  );
};

// src/components/sidebar/SidebarIcon.tsx
import { useState as useState2 } from "react";
import { SiCss, SiFramer, SiJavascript, SiReact, SiTailwindcss } from "react-icons/si";
import { jsx as jsx30 } from "react/jsx-runtime";
var DEFAULT_ITEMS2 = [
  { label: "Tailwind", icon: SiTailwindcss },
  { label: "React", icon: SiReact },
  { label: "JavaScript", icon: SiJavascript },
  { label: "Framer", icon: SiFramer },
  { label: "CSS", icon: SiCss }
];
var SidebarIcon = ({ items = DEFAULT_ITEMS2, onSelect }) => {
  const [selected, setSelected] = useState2(0);
  return /* @__PURE__ */ jsx30("nav", { className: "h-screen w-fit bg-neutral p-2 text-neutral-content", children: /* @__PURE__ */ jsx30("ul", { className: "menu gap-2", children: items.map(({ label, icon: Icon2 }, index) => /* @__PURE__ */ jsx30("li", { children: /* @__PURE__ */ jsx30(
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
      children: /* @__PURE__ */ jsx30(Icon2, {})
    }
  ) }, label)) }) });
};

// src/components/ticket/TicketHeader.tsx
import { jsx as jsx31, jsxs as jsxs25 } from "react/jsx-runtime";
var TicketHeader = ({ title, status, statusColor = "neutral" }) => /* @__PURE__ */ jsxs25("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
  /* @__PURE__ */ jsx31("h1", { className: "text-2xl font-medium tracking-tight", children: title }),
  status && /* @__PURE__ */ jsx31(Marker, { text: status, color: statusColor })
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
import { jsx as jsx32 } from "react/jsx-runtime";
var SIZES3 = {
  site: CONTAINER,
  md: "mx-auto max-w-screen-md px-4 sm:px-6",
  sm: "mx-auto max-w-screen-sm px-4 sm:px-6"
};
var Container = ({ children, size = "site", className }) => /* @__PURE__ */ jsx32("div", { className: cx(SIZES3[size], className), children });
var Section = ({ children, id, size, className, sectionClassName }) => /* @__PURE__ */ jsx32("section", { id, className: cx(SECTION, sectionClassName), children: /* @__PURE__ */ jsx32(Container, { size, className, children }) });

// src/components/section/SectionHeader.tsx
import { jsx as jsx33, jsxs as jsxs26 } from "react/jsx-runtime";
var SectionHeader = ({ title, subtitle, as = "h2", align = "start", className }) => {
  const Heading = as;
  return /* @__PURE__ */ jsxs26("div", { className: cx("flex flex-col gap-4 sm:gap-6", align === "center" && "text-center", className), children: [
    /* @__PURE__ */ jsx33(Heading, { className: as === "h1" ? TEXT.display : TEXT.heading, children: title }),
    subtitle && /* @__PURE__ */ jsx33("p", { className: cx(TEXT.lead, align === "center" ? "mx-auto max-w-xl" : "max-w-lg"), children: subtitle })
  ] });
};

// src/components/section/Html.tsx
import { jsx as jsx34 } from "react/jsx-runtime";
var Html = ({
  value,
  as: Tag2 = "span",
  className
}) => typeof value === "string" ? /* @__PURE__ */ jsx34(Tag2, { className, dangerouslySetInnerHTML: { __html: value } }) : /* @__PURE__ */ jsx34(Tag2, { className, children: value });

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
import { jsx as jsx35, jsxs as jsxs27 } from "react/jsx-runtime";
var ThemeToggle = ({ label = "Alternar tema", className }) => /* @__PURE__ */ jsxs27(
  "button",
  {
    type: "button",
    "data-set-theme": "toggle",
    "aria-label": label,
    title: label,
    className: cx("btn btn-ghost btn-square h-12 w-12", className),
    children: [
      /* @__PURE__ */ jsx35(Icon, { name: "sun", className: "hidden h-6 w-6 dark:block" }),
      /* @__PURE__ */ jsx35(Icon, { name: "moon", className: "h-6 w-6 dark:hidden" })
    ]
  }
);
var ThemeSwitcher = ({
  labels = { light: "Tema claro", dark: "Tema escuro", system: "Tema do sistema" },
  className
}) => /* @__PURE__ */ jsx35("div", { className: cx("flex items-center gap-1", className), children: ["light", "dark", "system"].map((theme) => /* @__PURE__ */ jsx35(
  "button",
  {
    type: "button",
    "data-set-theme": theme,
    "aria-label": labels[theme],
    title: labels[theme],
    className: "btn btn-ghost btn-sm btn-circle",
    children: /* @__PURE__ */ jsx35(Icon, { name: theme === "light" ? "sun" : theme === "dark" ? "moon" : "monitor", size: 16 })
  },
  theme
)) });

// src/components/banner/BannerPhoto.tsx
import { jsx as jsx36, jsxs as jsxs28 } from "react/jsx-runtime";
var BannerPhoto = ({ title, subtitle, photo }) => /* @__PURE__ */ jsxs28(Section, { className: "flex flex-col gap-16", children: [
  /* @__PURE__ */ jsx36("div", { className: "max-w-2xl", children: /* @__PURE__ */ jsx36(SectionHeader, { as: "h1", title, subtitle }) }),
  /* @__PURE__ */ jsx36(PhotoFigure, { photo, className: "h-auto w-full rounded-3xl", width: 1280, height: 640 })
] });
var PhotoFigure = ({
  photo,
  className,
  figureClassName,
  width,
  height
}) => /* @__PURE__ */ jsxs28("figure", { className: figureClassName, children: [
  /* @__PURE__ */ jsx36(
    "img",
    {
      className,
      width: photo.width ?? width,
      height: photo.height ?? height,
      src: photo.url,
      alt: photo.alt ?? ""
    }
  ),
  photo.credit && /* @__PURE__ */ jsx36("figcaption", { className: "mt-2 text-center text-sm text-base-content/70", children: /* @__PURE__ */ jsx36(Html, { value: photo.credit, as: "div" }) })
] });

// src/components/banner/BannerHeading.tsx
import { jsx as jsx37 } from "react/jsx-runtime";
var BannerHeading = ({ title, subtitle }) => /* @__PURE__ */ jsx37(Section, { children: /* @__PURE__ */ jsx37(SectionHeader, { as: "h1", align: "center", title, subtitle }) });

// src/components/banner/BannerBox.tsx
import { jsx as jsx38, jsxs as jsxs29 } from "react/jsx-runtime";
var BannerBox = ({ title, subtitle, action }) => /* @__PURE__ */ jsx38(Section, { className: "text-center", children: /* @__PURE__ */ jsxs29("div", { className: cx(SURFACE, "flex flex-col items-center gap-8 px-5 py-16 sm:gap-10"), children: [
  /* @__PURE__ */ jsxs29("div", { className: "flex flex-col gap-4 sm:gap-6", children: [
    /* @__PURE__ */ jsx38("h2", { className: cx("mx-auto", TEXT.heading), children: title }),
    subtitle && /* @__PURE__ */ jsx38(Html, { value: subtitle, as: "p", className: "mx-auto max-w-2xl text-lg text-base-content/70" })
  ] }),
  action && /* @__PURE__ */ jsx38("a", { href: action.href, target: action.target, className: ACTION, children: action.label })
] }) });

// src/components/content/ContentSplit.tsx
import { jsx as jsx39, jsxs as jsxs30 } from "react/jsx-runtime";
var ContentSplit = ({ title, text, action }) => /* @__PURE__ */ jsx39(Section, { children: /* @__PURE__ */ jsxs30("div", { className: "grid gap-12 lg:grid-cols-3 lg:gap-8", children: [
  /* @__PURE__ */ jsx39("h2", { className: TEXT.heading, children: title }),
  /* @__PURE__ */ jsxs30("div", { className: "flex flex-col items-start gap-8 sm:gap-10 lg:col-span-2", children: [
    /* @__PURE__ */ jsx39(Html, { value: text, as: "p", className: TEXT.body }),
    action && /* @__PURE__ */ jsx39("a", { href: action.href, target: action.target, className: ACTION, children: action.label })
  ] })
] }) });

// src/components/accordion/AccordionList.tsx
import { jsx as jsx40, jsxs as jsxs31 } from "react/jsx-runtime";
var AccordionList = ({ title, items, group = "accordion" }) => /* @__PURE__ */ jsx40(Section, { children: /* @__PURE__ */ jsxs31("div", { className: "grid gap-12 lg:grid-cols-3 lg:gap-8", children: [
  /* @__PURE__ */ jsx40("h2", { className: TEXT.heading, children: title }),
  /* @__PURE__ */ jsx40("div", { className: "-mt-3 lg:col-span-2", children: items.map((item, index) => /* @__PURE__ */ jsxs31(
    "details",
    {
      name: group,
      className: "collapse collapse-arrow rounded-box border-b border-base-300 open:border-transparent open:bg-base-200",
      children: [
        /* @__PURE__ */ jsxs31("summary", { className: "collapse-title px-4 py-6 text-lg font-medium", children: [
          /* @__PURE__ */ jsx40(Html, { value: item.name }),
          item.type && /* @__PURE__ */ jsx40("span", { className: "badge badge-soft badge-accent ml-2 align-middle", children: item.type })
        ] }),
        /* @__PURE__ */ jsx40("div", { className: "collapse-content px-4 pr-6", children: /* @__PURE__ */ jsx40(Html, { value: item.description, as: "p", className: "text-base text-base-content/70" }) })
      ]
    },
    index
  )) })
] }) });

// src/components/card/CardGrid.tsx
import { jsx as jsx41, jsxs as jsxs32 } from "react/jsx-runtime";
var CardGrid = ({ title, items, linkLabel = "ver mais" }) => /* @__PURE__ */ jsx41(Section, { children: /* @__PURE__ */ jsxs32("div", { className: "flex flex-col gap-12 sm:gap-16", children: [
  /* @__PURE__ */ jsx41("h2", { className: TEXT.heading, children: title }),
  /* @__PURE__ */ jsx41("div", { className: "grid gap-8 lg:grid-cols-3", children: items.map((item, index) => /* @__PURE__ */ jsx41("div", { className: cx(SURFACE, "flex flex-col gap-12 px-6 py-8"), children: /* @__PURE__ */ jsxs32("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsx41("h3", { className: TEXT.title, children: item.name }),
    /* @__PURE__ */ jsx41(Html, { value: item.description, as: "p", className: TEXT.body }),
    item.url && /* @__PURE__ */ jsx41("p", { className: "flex justify-end", children: /* @__PURE__ */ jsx41("a", { href: item.url, className: "link link-hover px-5 py-1 text-base font-medium text-base-content/70", children: linkLabel }) })
  ] }) }, index)) })
] }) });

// src/components/card/CardColumns.tsx
import { jsx as jsx42, jsxs as jsxs33 } from "react/jsx-runtime";
var CardColumns = ({ title, columns }) => /* @__PURE__ */ jsx42(Section, { children: /* @__PURE__ */ jsxs33("div", { className: "flex flex-col gap-8 lg:gap-12", children: [
  /* @__PURE__ */ jsx42("h2", { className: TEXT.heading, children: title }),
  /* @__PURE__ */ jsx42("div", { className: "grid gap-8 lg:grid-cols-2", children: columns.map((column, index) => /* @__PURE__ */ jsx42("div", { className: cx("space-y-8", index === 1 && "lg:mt-16"), children: column.map((item, itemIndex) => /* @__PURE__ */ jsxs33("div", { className: cx(SURFACE, "flex flex-col gap-4 px-6 py-8"), children: [
    /* @__PURE__ */ jsx42("h3", { className: TEXT.title, children: item.name }),
    /* @__PURE__ */ jsx42(Html, { value: item.description, as: "p", className: TEXT.body })
  ] }, itemIndex)) }, index)) })
] }) });

// src/components/card/TeamGrid.tsx
import { jsx as jsx43, jsxs as jsxs34 } from "react/jsx-runtime";
var TeamGrid = ({ title = "nosso time", items }) => /* @__PURE__ */ jsx43(Section, { children: /* @__PURE__ */ jsxs34("div", { className: "space-y-12", children: [
  /* @__PURE__ */ jsx43("h2", { className: TEXT.heading, children: title }),
  /* @__PURE__ */ jsx43("ul", { role: "list", className: "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3", children: items.map((item) => /* @__PURE__ */ jsx43("li", { className: cx(OUTLINE, "px-6 py-8"), children: /* @__PURE__ */ jsxs34("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx43("img", { className: "mx-auto h-auto w-3xs rounded-box", src: item.image, alt: item.name }),
    /* @__PURE__ */ jsxs34("div", { className: "text-center", children: [
      /* @__PURE__ */ jsx43("h3", { className: "text-lg font-medium", children: item.name }),
      /* @__PURE__ */ jsx43("p", { className: cx("text-base", TEXT.muted), children: item.role })
    ] })
  ] }) }, item.name)) })
] }) });

// src/components/contact/ContactCards.tsx
import { jsx as jsx44, jsxs as jsxs35 } from "react/jsx-runtime";
var ContactCards = ({ items }) => /* @__PURE__ */ jsx44(Section, { children: /* @__PURE__ */ jsx44("dl", { className: "grid gap-6 lg:grid-cols-3", children: items.map((item) => /* @__PURE__ */ jsxs35("div", { className: cx(SURFACE, "px-6 py-8"), children: [
  /* @__PURE__ */ jsx44("dt", { className: "sr-only", children: item.label }),
  /* @__PURE__ */ jsxs35("dd", { className: "flex h-full flex-col justify-between gap-12", children: [
    /* @__PURE__ */ jsx44(Icon, { name: item.icon, className: "h-6 w-6 text-primary" }),
    /* @__PURE__ */ jsx44("p", { className: "text-base font-medium", children: item.href ? /* @__PURE__ */ jsx44("a", { href: item.href, children: item.value }) : item.value })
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
import { jsx as jsx45, jsxs as jsxs36 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx45(Section, { children: /* @__PURE__ */ jsxs36("div", { className: "grid gap-12 lg:grid-cols-2 lg:gap-8", children: [
    /* @__PURE__ */ jsxs36("div", { className: "flex flex-col gap-4 sm:gap-6", children: [
      /* @__PURE__ */ jsx45("h2", { className: TEXT.heading, children: title }),
      subtitle && /* @__PURE__ */ jsx45("p", { className: cx("max-w-lg", TEXT.lead), children: subtitle }),
      note && /* @__PURE__ */ jsx45("p", { className: cx("max-w-lg italic", TEXT.lead), children: note })
    ] }),
    /* @__PURE__ */ jsxs36("form", { action, method, className: "mt-3 flex flex-col gap-y-6", children: [
      fields.map((field) => {
        const id = `field-${field.name}`;
        const common = { id, name: field.name, required: field.required, autoComplete: field.autoComplete };
        return /* @__PURE__ */ jsxs36("div", { children: [
          /* @__PURE__ */ jsx45("label", { htmlFor: id, className: "sr-only", children: field.label }),
          field.type === "textarea" ? /* @__PURE__ */ jsx45("textarea", { ...common, rows: field.rows ?? 3, placeholder: field.placeholder, className: cx("textarea", FIELD, tone) }) : field.type === "select" ? /* @__PURE__ */ jsxs36("select", { ...common, className: cx("select", FIELD, tone), defaultValue: "", children: [
            /* @__PURE__ */ jsx45("option", { value: "", disabled: true, children: field.placeholder ?? "--" }),
            field.options?.map((option) => /* @__PURE__ */ jsx45("option", { value: option.value, children: option.label }, option.value))
          ] }) : /* @__PURE__ */ jsx45("input", { ...common, type: field.type ?? "text", placeholder: field.placeholder, className: cx("input", FIELD, tone) })
        ] }, field.name);
      }),
      /* @__PURE__ */ jsx45("button", { type: "submit", className: cx(ACTION, "w-full"), children: submitLabel })
    ] })
  ] }) });
};

// src/components/media/MediaSplit.tsx
import { jsx as jsx46, jsxs as jsxs37 } from "react/jsx-runtime";
var MediaSplit = ({ title, text, photo, stats }) => /* @__PURE__ */ jsx46(Section, { children: /* @__PURE__ */ jsxs37("div", { className: "grid gap-16 lg:grid-cols-2 lg:gap-24", children: [
  /* @__PURE__ */ jsx46(
    PhotoFigure,
    {
      photo,
      figureClassName: "max-w-lg",
      className: "mx-auto h-auto w-full max-w-xl rounded-3xl",
      width: 576,
      height: 864
    }
  ),
  /* @__PURE__ */ jsxs37("div", { className: "flex flex-col gap-10", children: [
    /* @__PURE__ */ jsxs37("div", { className: "space-y-8 sm:space-y-12", children: [
      /* @__PURE__ */ jsx46("h2", { className: TEXT.heading, children: title }),
      /* @__PURE__ */ jsx46(Html, { value: text, as: "div", className: `space-y-6 ${TEXT.body}` })
    ] }),
    stats && stats.length > 0 && /* @__PURE__ */ jsx46("dl", { className: "grid grid-cols-1 gap-6 sm:grid-cols-2", children: stats.map((stat) => /* @__PURE__ */ jsxs37("div", { className: "rounded-box border border-base-300 p-6", children: [
      /* @__PURE__ */ jsx46("dt", { className: "text-base", children: stat.name }),
      /* @__PURE__ */ jsx46("dd", { className: "text-3xl font-medium tracking-tight", children: stat.value })
    ] }, stat.name)) })
  ] })
] }) });

// src/components/pricing/PricingTable.tsx
import { RiCheckboxCircleFill } from "react-icons/ri";
import { jsx as jsx47, jsxs as jsxs38 } from "react/jsx-runtime";
var PricingTable = ({ items }) => /* @__PURE__ */ jsx47(Section, { children: /* @__PURE__ */ jsx47("div", { className: "-mt-8 grid gap-8 lg:mt-0 lg:grid-cols-3", children: items.map((item) => /* @__PURE__ */ jsxs38("div", { className: cx("relative flex flex-col gap-8 rounded-box p-8", item.isFlagged && "bg-base-200"), children: [
  /* @__PURE__ */ jsxs38("div", { className: "flex-1", children: [
    /* @__PURE__ */ jsx47("h2", { className: TEXT.title, children: item.name }),
    /* @__PURE__ */ jsxs38("p", { className: "mt-4 flex items-baseline", children: [
      /* @__PURE__ */ jsx47("span", { className: "text-4xl font-medium tracking-tight", children: item.price }),
      item.periodicity && /* @__PURE__ */ jsx47("span", { className: cx("ml-1 text-sm font-medium", TEXT.muted), children: item.periodicity })
    ] }),
    item.description && /* @__PURE__ */ jsx47("p", { className: cx("mt-6", TEXT.muted), children: item.description }),
    /* @__PURE__ */ jsx47("ul", { role: "list", className: "mt-6 space-y-6", children: item.features.map((feature) => /* @__PURE__ */ jsxs38("li", { className: "flex gap-3", children: [
      /* @__PURE__ */ jsx47(RiCheckboxCircleFill, { className: "h-6 w-6 shrink-0 text-primary", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx47("span", { children: feature })
    ] }, feature)) })
  ] }),
  /* @__PURE__ */ jsx47("a", { href: item.action?.href ?? "#", className: cx(ACTION, "w-full"), children: item.action?.label ?? "Assinar" })
] }, item.name)) }) });

// src/components/testimonial/Testimonials.tsx
import { RiStarFill } from "react-icons/ri";
import { jsx as jsx48, jsxs as jsxs39 } from "react/jsx-runtime";
var Testimonials = ({ title, items, stars = 3 }) => /* @__PURE__ */ jsx48(Section, { children: /* @__PURE__ */ jsxs39("div", { className: "flex flex-col items-center gap-12 lg:gap-20", children: [
  /* @__PURE__ */ jsx48("h2", { className: cx("mx-auto max-w-xl text-center", TEXT.heading), children: title }),
  /* @__PURE__ */ jsx48("div", { className: "grid divide-y divide-base-300 lg:grid-cols-3 lg:divide-x lg:divide-y-0", children: items.map((item) => /* @__PURE__ */ jsxs39("figure", { className: "mx-auto flex max-w-lg flex-col items-center gap-6 py-8 lg:px-8 lg:py-0", children: [
    /* @__PURE__ */ jsx48("div", { className: "flex flex-row gap-2", children: Array.from({ length: stars }).map((_, index) => /* @__PURE__ */ jsx48(RiStarFill, { className: "h-6 w-6 text-primary", "aria-hidden": "true" }, index)) }),
    /* @__PURE__ */ jsx48("blockquote", { className: cx("text-center text-lg italic leading-loose", TEXT.muted), children: /* @__PURE__ */ jsx48("p", { children: item.message }) }),
    /* @__PURE__ */ jsxs39("figcaption", { className: "flex flex-col gap-4", children: [
      item.image && /* @__PURE__ */ jsx48("img", { className: "mx-auto h-8 w-8 rounded-sm", src: item.image, alt: "" }),
      /* @__PURE__ */ jsxs39("div", { className: "text-center", children: [
        /* @__PURE__ */ jsx48("div", { className: "text-base font-medium", children: item.name }),
        item.description && /* @__PURE__ */ jsx48("div", { className: cx("text-sm", TEXT.muted), children: item.description })
      ] })
    ] })
  ] }, item.name)) })
] }) });

// src/components/tech/TechGrid.tsx
import { useState as useState3 } from "react";
import { BiInfinite, BiLogoPostgresql } from "react-icons/bi";
import { DiCssTricks, DiDebian, DiGo, DiHeroku } from "react-icons/di";
import {
  FaAws,
  FaCloudflare,
  FaDocker,
  FaFly,
  FaGitAlt,
  FaGithub as FaGithub3,
  FaGitlab,
  FaLinux,
  FaPython,
  FaUbuntu
} from "react-icons/fa";
import {
  SiAnsible,
  SiBitwarden,
  SiCircleci,
  SiDeno,
  SiGithubactions,
  SiHelm,
  SiKubernetes,
  SiOpentofu,
  SiSqlite,
  SiVault
} from "react-icons/si";
import { TbBrandTerraform } from "react-icons/tb";
import { jsx as jsx49, jsxs as jsxs40 } from "react/jsx-runtime";
var TECH_ICONS = {
  FaUbuntu,
  FaCloudflare,
  FaLinux,
  FaAws,
  FaPython,
  FaGitAlt,
  FaDocker,
  FaGithub: FaGithub3,
  FaGitlab,
  FaFly,
  DiGo,
  DiHeroku,
  DiDebian,
  DiCssTricks,
  SiGithubactions,
  SiKubernetes,
  SiCircleci,
  SiAnsible,
  SiHelm,
  SiSqlite,
  SiBitwarden,
  SiVault,
  SiOpentofu,
  SiDeno,
  TbBrandTerraform,
  BiLogoPostgresql,
  BiInfinite
};
var TechGrid = ({ techs, categories }) => {
  const [active, setActive] = useState3(null);
  return /* @__PURE__ */ jsxs40("div", { children: [
    /* @__PURE__ */ jsx49("div", { className: "mb-4 flex flex-wrap gap-2", children: categories.map((category) => /* @__PURE__ */ jsx49(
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
    /* @__PURE__ */ jsx49("div", { className: "grid grid-cols-3 gap-4 sm:grid-cols-4", children: techs.map((tech) => {
      const TechIcon = TECH_ICONS[tech.iconKey];
      return /* @__PURE__ */ jsxs40(
        "div",
        {
          className: cx(
            "flex flex-col items-center justify-center gap-2 rounded-box border border-base-300 bg-base-100 px-3 py-5",
            "transition-opacity duration-200",
            active !== null && tech.cat !== active ? "opacity-20" : "opacity-100"
          ),
          children: [
            TechIcon && /* @__PURE__ */ jsx49(TechIcon, { size: 32 }),
            /* @__PURE__ */ jsx49("span", { className: "text-center text-xs font-medium text-base-content/60", children: tech.name })
          ]
        },
        tech.name
      );
    }) })
  ] });
};
var TechSection = ({ title, text, techs, categories }) => /* @__PURE__ */ jsx49(Section, { children: /* @__PURE__ */ jsxs40("div", { className: "flex flex-col gap-16 lg:flex-row", children: [
  /* @__PURE__ */ jsxs40("div", { className: "flex flex-col justify-center gap-4 lg:w-1/2", children: [
    /* @__PURE__ */ jsx49("h2", { className: TEXT.heading, children: title }),
    text && /* @__PURE__ */ jsx49("p", { className: cx("text-lg leading-relaxed", TEXT.muted), children: text })
  ] }),
  /* @__PURE__ */ jsx49("div", { className: "lg:w-1/2", children: /* @__PURE__ */ jsx49(TechGrid, { techs, categories }) })
] }) });

// src/components/menu/SiteHeader.tsx
import { Fragment as Fragment4, jsx as jsx50, jsxs as jsxs41 } from "react/jsx-runtime";
var Chevron = () => /* @__PURE__ */ jsx50("svg", { className: "h-4 w-4", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "none", children: /* @__PURE__ */ jsx50("path", { stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "m19 9-7 7-7-7" }) });
var SiteHeader = ({
  brand,
  brandHref = "/",
  logo = /* @__PURE__ */ jsx50(Icon, { name: "duck", className: "h-8 w-auto -scale-x-100" }),
  items = [],
  action,
  themeToggle = true,
  menuLabel = "Abrir menu"
}) => /* @__PURE__ */ jsxs41("nav", { className: cx("navbar min-h-0 flex-wrap py-4", CONTAINER), children: [
  /* @__PURE__ */ jsx50("div", { className: cx("navbar-start w-auto flex-1", items.length > 0 && "md:flex-none"), children: /* @__PURE__ */ jsxs41("a", { href: brandHref, className: "flex items-center gap-3", children: [
    logo,
    /* @__PURE__ */ jsx50("span", { className: "self-center whitespace-nowrap text-xl font-semibold", children: brand })
  ] }) }),
  items.length > 0 && /* @__PURE__ */ jsx50("ul", { className: "navbar-center hidden flex-1 items-center justify-center gap-8 font-medium md:flex", children: items.map(
    (item) => item.children ? /* @__PURE__ */ jsxs41("li", { className: "dropdown dropdown-center", children: [
      /* @__PURE__ */ jsxs41("div", { tabIndex: 0, role: "button", className: "flex cursor-pointer items-center gap-1.5", children: [
        item.label,
        /* @__PURE__ */ jsx50(Chevron, {})
      ] }),
      /* @__PURE__ */ jsx50(
        "ul",
        {
          tabIndex: 0,
          className: "dropdown-content menu z-10 mt-3 w-max gap-1 rounded-box bg-primary p-4 text-sm text-primary-content shadow",
          children: item.children.map((child) => /* @__PURE__ */ jsx50("li", { children: /* @__PURE__ */ jsx50("a", { href: child.href, className: "px-0 py-1 hover:bg-transparent hover:underline", children: child.label }) }, child.href))
        }
      )
    ] }, item.label) : /* @__PURE__ */ jsx50("li", { children: /* @__PURE__ */ jsx50("a", { href: item.href, className: "hover:underline", children: item.label }) }, item.label)
  ) }),
  /* @__PURE__ */ jsxs41("div", { className: "navbar-end w-auto gap-1 md:gap-2", children: [
    themeToggle && /* @__PURE__ */ jsx50(ThemeToggle, {}),
    action && /* @__PURE__ */ jsx50("a", { href: action.href, target: action.target, className: "btn btn-primary btn-sm h-auto px-3 py-2 text-sm font-medium", children: action.label }),
    items.length > 0 && /* @__PURE__ */ jsxs41("div", { className: "dropdown dropdown-end md:hidden", children: [
      /* @__PURE__ */ jsx50("div", { tabIndex: 0, role: "button", "aria-label": menuLabel, className: "btn btn-ghost btn-square", children: /* @__PURE__ */ jsx50("svg", { className: "h-6 w-6", "aria-hidden": "true", viewBox: "0 0 24 24", fill: "none", children: /* @__PURE__ */ jsx50("path", { stroke: "currentColor", strokeLinecap: "round", strokeWidth: "2", d: "M5 7h14M5 12h14M5 17h14" }) }) }),
      /* @__PURE__ */ jsx50("ul", { tabIndex: 0, className: "dropdown-content menu z-10 mt-3 w-64 rounded-box border border-base-300 bg-base-100 p-2 shadow", children: items.map((item) => /* @__PURE__ */ jsx50("li", { children: item.children ? /* @__PURE__ */ jsxs41(Fragment4, { children: [
        /* @__PURE__ */ jsx50("span", { className: "menu-title", children: item.label }),
        /* @__PURE__ */ jsx50("ul", { children: item.children.map((child) => /* @__PURE__ */ jsx50("li", { children: /* @__PURE__ */ jsx50("a", { href: child.href, children: child.label }) }, child.href)) })
      ] }) : /* @__PURE__ */ jsx50("a", { href: item.href, children: item.label }) }, item.label)) })
    ] })
  ] })
] });

// src/components/menu/InlineMenu.tsx
import React6 from "react";
import { jsx as jsx51, jsxs as jsxs42 } from "react/jsx-runtime";
var InlineMenu = ({ brand, brandHref = "/", links = [], separator = "/", className }) => /* @__PURE__ */ jsxs42("div", { className: cx("flex flex-wrap items-center justify-between gap-y-2", className), children: [
  /* @__PURE__ */ jsx51("a", { href: brandHref, className: "font-semibold text-base-content", children: brand }),
  links.length > 0 && /* @__PURE__ */ jsx51("nav", { className: "flex gap-1 text-base-content/70", children: links.map((link, index) => /* @__PURE__ */ jsxs42(React6.Fragment, { children: [
    index > 0 && /* @__PURE__ */ jsx51("span", { "aria-hidden": "true", children: separator }),
    /* @__PURE__ */ jsx51("a", { href: link.href, className: "link link-hover hover:text-base-content", children: link.label })
  ] }, link.href)) })
] });

// src/components/menu/NavGroups.tsx
import { jsx as jsx52, jsxs as jsxs43 } from "react/jsx-runtime";
var NavGroups = ({
  title,
  groups,
  current,
  filter = true,
  filterPlaceholder = "Filtrar\u2026",
  filterId = "nav-filter",
  open = false
}) => /* @__PURE__ */ jsxs43("details", { open, className: "collapse collapse-plus mb-8 rounded-box border border-base-300", children: [
  /* @__PURE__ */ jsx52("summary", { className: "collapse-title px-4 py-2 font-medium", children: title }),
  /* @__PURE__ */ jsxs43("div", { className: "collapse-content px-4 text-sm", children: [
    filter && /* @__PURE__ */ jsx52("input", { type: "search", id: filterId, placeholder: filterPlaceholder, "aria-label": filterPlaceholder, className: "input input-sm mt-2 w-full" }),
    groups.map((group) => /* @__PURE__ */ jsxs43("section", { "data-nav-group": true, children: [
      /* @__PURE__ */ jsx52("h4", { className: "mb-1 mt-4 text-xs font-medium text-base-content/60", children: group.label }),
      /* @__PURE__ */ jsx52("ul", { className: "menu w-full p-0", children: group.links.map((link) => {
        const active = current !== void 0 && (current === link.id || current === link.href);
        return /* @__PURE__ */ jsx52("li", { "data-nav-item": true, children: /* @__PURE__ */ jsx52("a", { href: link.href, "aria-current": active ? "page" : void 0, className: active ? "menu-active" : void 0, children: link.label }) }, link.href);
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
import { Fragment as Fragment5, jsx as jsx53, jsxs as jsxs44 } from "react/jsx-runtime";
var StatusBadge = ({ level, label, className }) => {
  const style = STATUS_LEVELS[level];
  return /* @__PURE__ */ jsxs44("span", { className: cx("inline-flex items-center gap-2 text-sm font-medium", style.text, className), children: [
    /* @__PURE__ */ jsx53("span", { className: cx("h-2 w-2 rounded-full", style.solid), "aria-hidden": "true" }),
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
  const content = /* @__PURE__ */ jsxs44(Fragment5, { children: [
    /* @__PURE__ */ jsx53(Icon, { name: style.icon, "aria-hidden": "true" }),
    label ?? style.label
  ] });
  return href ? /* @__PURE__ */ jsx53("a", { href, className: classes, children: content }) : /* @__PURE__ */ jsx53("span", { className: classes, children: content });
};

// src/components/status/UptimeBar.tsx
import { jsx as jsx54, jsxs as jsxs45 } from "react/jsx-runtime";
var UptimeBar = ({ days, summary, startLabel, endLabel = "Hoje", ariaLabel }) => /* @__PURE__ */ jsxs45("div", { children: [
  /* @__PURE__ */ jsx54("div", { className: "flex h-8 gap-px", role: "img", "aria-label": ariaLabel ?? `Hist\xF3rico de ${days.length} dias`, children: days.map((day, index) => /* @__PURE__ */ jsx54("div", { className: cx("flex-1 rounded-sm", STATUS_LEVELS[day.level].solid), title: day.title }, index)) }),
  /* @__PURE__ */ jsxs45("div", { className: "mt-2 flex justify-between text-xs text-base-content/60", children: [
    /* @__PURE__ */ jsx54("span", { children: startLabel ?? `${days.length} dias atr\xE1s` }),
    summary && /* @__PURE__ */ jsx54("span", { children: summary }),
    /* @__PURE__ */ jsx54("span", { children: endLabel })
  ] })
] });

// src/components/status/StatusServices.tsx
import { jsx as jsx55, jsxs as jsxs46 } from "react/jsx-runtime";
var StatusServiceRow = ({ name, level, uptime }) => /* @__PURE__ */ jsxs46("div", { className: "px-5 py-4", children: [
  /* @__PURE__ */ jsxs46("div", { className: cx("flex items-center justify-between gap-4", uptime && "mb-3"), children: [
    /* @__PURE__ */ jsx55("h3", { className: "font-medium", children: name }),
    /* @__PURE__ */ jsx55(StatusBadge, { level })
  ] }),
  uptime && /* @__PURE__ */ jsx55(UptimeBar, { ...uptime })
] });
var StatusServices = ({ title = "Servi\xE7os", services }) => /* @__PURE__ */ jsxs46("section", { "aria-label": typeof title === "string" ? title : void 0, children: [
  title && /* @__PURE__ */ jsx55("h2", { className: "mb-3 text-lg font-medium", children: title }),
  /* @__PURE__ */ jsx55("div", { className: "divide-y divide-base-300 rounded-box border border-base-300 bg-base-100", children: services.map((service) => /* @__PURE__ */ jsx55(StatusServiceRow, { ...service }, service.name)) })
] });

// src/components/status/StatusOverall.tsx
import { jsx as jsx56, jsxs as jsxs47 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs47("div", { role: "status", className: cx("flex items-center gap-4 rounded-box border p-5", style.soft), children: [
    /* @__PURE__ */ jsx56("span", { className: cx("flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg", style.text), "aria-hidden": "true", children: /* @__PURE__ */ jsx56(Icon, { name: style.icon, size: 28 }) }),
    /* @__PURE__ */ jsxs47("div", { children: [
      /* @__PURE__ */ jsx56("h2", { className: "text-lg font-medium", children: title ?? HEADLINES[level] }),
      description && /* @__PURE__ */ jsx56("p", { className: "text-sm text-base-content/70", children: description })
    ] })
  ] });
};

// src/components/status/IncidentCard.tsx
import { Fragment as Fragment6, jsx as jsx57, jsxs as jsxs48 } from "react/jsx-runtime";
var IncidentCard = ({ incident, defaultOpen = false, postmortemLabel = "Ler o postmortem" }) => {
  const services = incident.services ?? [];
  return /* @__PURE__ */ jsxs48("details", { open: defaultOpen, className: "collapse collapse-arrow rounded-box border border-base-300 bg-base-100", children: [
    /* @__PURE__ */ jsxs48("summary", { className: "collapse-title p-5 pr-12", children: [
      /* @__PURE__ */ jsx57("h3", { className: "font-medium", children: incident.title }),
      /* @__PURE__ */ jsxs48("p", { className: "mt-1 text-sm text-base-content/70", children: [
        incident.date,
        " \xB7 ",
        /* @__PURE__ */ jsx57("span", { className: incident.resolved ? "text-success" : "text-warning", children: incident.stage })
      ] }),
      (services.length > 0 || incident.impact) && /* @__PURE__ */ jsxs48("p", { className: "mt-1 text-sm text-base-content/70", children: [
        services.length > 0 && /* @__PURE__ */ jsxs48(Fragment6, { children: [
          "Afeta: ",
          services.join(", ")
        ] }),
        services.length > 0 && incident.impact && " \xB7 ",
        incident.impact && /* @__PURE__ */ jsxs48(Fragment6, { children: [
          "Impacto: ",
          /* @__PURE__ */ jsx57("span", { className: STATUS_LEVELS[incident.impact].text, children: STATUS_LEVELS[incident.impact].label })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs48("div", { className: "collapse-content p-0", children: [
      /* @__PURE__ */ jsx57("ol", { className: "space-y-4 border-t border-base-300 px-5 py-4", children: incident.updates.map((update, index) => /* @__PURE__ */ jsxs48("li", { className: "flex gap-4", children: [
        /* @__PURE__ */ jsx57("time", { dateTime: update.datetime, className: "w-12 shrink-0 pt-0.5 text-sm tabular-nums text-base-content/70", children: update.time }),
        /* @__PURE__ */ jsxs48("p", { className: "text-sm text-base-content/80", children: [
          /* @__PURE__ */ jsxs48("strong", { className: "font-medium text-base-content", children: [
            update.stage,
            "."
          ] }),
          " ",
          update.message
        ] })
      ] }, index)) }),
      incident.postmortem && /* @__PURE__ */ jsx57("div", { className: "border-t border-base-300 px-5 py-3", children: /* @__PURE__ */ jsx57("a", { href: incident.postmortem, target: "_blank", rel: "noopener noreferrer", className: "link text-sm font-medium", children: postmortemLabel }) })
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
}) => /* @__PURE__ */ jsxs48("section", { children: [
  /* @__PURE__ */ jsxs48("div", { className: "mb-3 flex items-baseline justify-between gap-4", children: [
    /* @__PURE__ */ jsx57("h2", { className: "text-lg font-medium", children: title }),
    moreHref && /* @__PURE__ */ jsx57("a", { href: moreHref, className: "link text-sm font-medium text-base-content/80", children: moreLabel })
  ] }),
  incidents.length === 0 ? /* @__PURE__ */ jsx57("p", { className: cx("rounded-box border border-base-300 bg-base-100 p-5 text-sm text-base-content/70"), children: empty }) : /* @__PURE__ */ jsx57("div", { className: "space-y-3", children: incidents.map((incident, index) => /* @__PURE__ */ jsx57(IncidentCard, { incident, defaultOpen: openFirst && index === 0 }, incident.id)) })
] });

// src/components/post/PostLink.tsx
import { jsx as jsx58, jsxs as jsxs49 } from "react/jsx-runtime";
var PostLink = ({ title, href, summary, tags = [], maxTags = 3 }) => /* @__PURE__ */ jsx58("a", { href, className: "group flex flex-nowrap py-2 text-base-content/70 transition-colors hover:text-base-content", children: /* @__PURE__ */ jsxs49("div", { className: "flex flex-1 flex-col truncate", children: [
  /* @__PURE__ */ jsxs49("div", { className: "font-medium text-base-content", children: [
    title,
    tags.slice(0, maxTags).map((tag) => /* @__PURE__ */ jsx58("span", { className: "badge badge-sm badge-soft ml-2 align-middle", children: tag }, tag)),
    tags.length > maxTags && /* @__PURE__ */ jsx58("span", { className: "badge badge-sm badge-soft ml-2 align-middle", children: "\u2026" })
  ] }),
  summary && /* @__PURE__ */ jsx58("div", { className: "text-sm", children: summary })
] }) });

// src/components/navigation/BackToTop.tsx
import { jsx as jsx59, jsxs as jsxs50 } from "react/jsx-runtime";
var BackToTop = ({ label = "Voltar ao topo", href = "#top", id = "back-to-top", className }) => /* @__PURE__ */ jsxs50("a", { id, href, className: cx("btn btn-outline btn-sm gap-2 font-normal", className), children: [
  /* @__PURE__ */ jsx59(Icon, { name: "arrow-up", size: 12 }),
  label
] });

// src/components/layout/site/SiteShell.tsx
import { jsx as jsx60, jsxs as jsxs51 } from "react/jsx-runtime";
var SiteShell = ({ children, header, footerColumns = [], footerSocials, footerAside, footer }) => /* @__PURE__ */ jsxs51("div", { className: "flex min-h-screen flex-col bg-base-100 text-base-content", children: [
  /* @__PURE__ */ jsx60(SiteHeader, { ...header }),
  /* @__PURE__ */ jsx60("main", { className: "flex-1", children }),
  footer ?? /* @__PURE__ */ jsx60(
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
import { jsx as jsx61, jsxs as jsxs52 } from "react/jsx-runtime";
var StatusShell = ({ children, brand, brandHref = "/", tagline = "Status do sistema", note }) => /* @__PURE__ */ jsxs52("div", { className: "flex min-h-screen flex-col bg-base-100 text-base-content", children: [
  /* @__PURE__ */ jsx61("header", { className: "border-b border-base-300", children: /* @__PURE__ */ jsxs52(Container, { size: "md", className: "flex items-center justify-between gap-4 py-4", children: [
    /* @__PURE__ */ jsxs52("a", { href: brandHref, className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsx61(Icon, { name: "duck", className: "h-8 w-auto -scale-x-100" }),
      /* @__PURE__ */ jsx61("span", { className: "text-xl font-semibold", children: brand })
    ] }),
    /* @__PURE__ */ jsxs52("div", { className: "flex items-center gap-2", children: [
      tagline && /* @__PURE__ */ jsx61("span", { className: "hidden text-sm text-base-content/70 sm:inline", children: tagline }),
      /* @__PURE__ */ jsx61(ThemeToggle, {})
    ] })
  ] }) }),
  /* @__PURE__ */ jsx61("main", { className: "flex-1 py-16 sm:py-20", children: /* @__PURE__ */ jsx61(Container, { size: "md", className: "space-y-8", children }) }),
  note && /* @__PURE__ */ jsx61("footer", { className: "pb-10", children: /* @__PURE__ */ jsx61(Container, { size: "md", className: "text-xs text-base-content/60", children: note }) })
] });

// src/components/layout/blog/BlogShell.tsx
import { jsx as jsx62, jsxs as jsxs53 } from "react/jsx-runtime";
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
}) => /* @__PURE__ */ jsxs53(
  PageShell,
  {
    menu: false,
    footer: /* @__PURE__ */ jsx62(
      Footer,
      {
        brand,
        socials,
        note: footerNote,
        extra: themeSwitcher ? /* @__PURE__ */ jsx62(ThemeSwitcher, {}) : void 0,
        width: brand ? "sm" : "md",
        contained: true,
        borderless: true
      }
    ),
    children: [
      brand && /* @__PURE__ */ jsx62("header", { className: "py-5", children: /* @__PURE__ */ jsx62(Container, { size: "sm", children: /* @__PURE__ */ jsx62(InlineMenu, { brand, links }) }) }),
      children
    ]
  }
);

// src/components/card/CardShowcase.tsx
import { jsx as jsx63, jsxs as jsxs54 } from "react/jsx-runtime";
var CardShowcase = ({ title, items }) => /* @__PURE__ */ jsxs54(Section, { children: [
  title && /* @__PURE__ */ jsx63("h2", { className: cx("mb-12 sm:mb-16", TEXT.heading), children: title }),
  /* @__PURE__ */ jsx63("div", { className: "grid grid-cols-1 gap-x-20 gap-y-12 text-center sm:grid-cols-2 lg:grid-cols-3", children: items.map((item, index) => /* @__PURE__ */ jsxs54("div", { className: "flex flex-col items-center gap-4", children: [
    item.tag && /* @__PURE__ */ jsx63("span", { className: "badge badge-soft", children: item.tag }),
    /* @__PURE__ */ jsx63("h3", { className: "text-2xl font-medium tracking-tight", children: item.title }),
    /* @__PURE__ */ jsx63("p", { className: TEXT.body, children: item.description }),
    item.action && /* @__PURE__ */ jsxs54("a", { href: item.action.href, className: "btn btn-primary font-medium", children: [
      item.action.label,
      /* @__PURE__ */ jsx63(Icon, { name: "arrow-left", size: 12, className: "rotate-180" })
    ] })
  ] }, index)) })
] });
export {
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
};

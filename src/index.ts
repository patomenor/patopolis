// Tipos compartilhados
export type { Color, Size } from './components/types';

// Announcement
export { AnnouncementTopFixed } from './components/announcement/AnnouncementTopFixed';
export type { AnnouncementTopFixedProps } from './components/announcement/AnnouncementTopFixed';

// Auth
export { AuthLogin } from './components/auth/AuthLogin';
export type { AuthLoginProps } from './components/auth/AuthLogin';
export { AuthTicket } from './components/auth/AuthTicket';
export type { AuthTicketProps } from './components/auth/AuthTicket';

// Banner
export { BannerBackground } from './components/banner/BannerBackground';
export type { BannerBackgroundProps } from './components/banner/BannerBackground';
export { BannerCta } from './components/banner/BannerCta';
export type { BannerCtaProps } from './components/banner/BannerCta';
export { BannerHero } from './components/banner/BannerHero';
export type { BannerHeroProps } from './components/banner/BannerHero';
export { BannerNewsletter } from './components/banner/BannerNewsletter';
export type { BannerNewsletterProps } from './components/banner/BannerNewsletter';
export { BannerSplit } from './components/banner/BannerSplit';
export type { BannerSplitProps } from './components/banner/BannerSplit';
export type { BannerAction, BannerTone } from './components/banner/shared';

// Card
export { CardProfile } from './components/card/CardProfile';
export type { CardProfileProps } from './components/card/CardProfile';
export { CardLinkColumns } from './components/card/CardLinkColumns';
export type { CardLinkColumnsProps } from './components/card/CardLinkColumns';
export type { LinkSection } from './components/card/linkSections';

// Chat
export { ChatThread } from './components/chat/ChatThread';
export type { ChatMessage, ChatThreadProps } from './components/chat/ChatThread';

// Feature
export { FeatureGrid } from './components/feature/FeatureGrid';
export type { FeatureGridProps, FeatureItem } from './components/feature/FeatureGrid';

// Footer
export { Footer } from './components/footer/Footer';
export type { FooterLink, FooterProps, FooterSocial, FooterWidth } from './components/footer/Footer';
export { FooterColumns } from './components/footer/FooterColumns';
export type { FooterColumn, FooterColumnsProps } from './components/footer/FooterColumns';

// Form
export { Button } from './components/form/Button';
export { buttonClassName } from './components/form/Button';
export type { ButtonProps, ButtonStyleProps, ButtonVariant } from './components/form/Button';

// Icon
export { Icon } from './components/icon/Icon';
export type { IconName, IconProps } from './components/icon/Icon';

// Marker
export { Marker } from './components/marker/Marker';
export type { MarkerProps } from './components/marker/Marker';
export { Tag } from './components/marker/Tag';
export type { TagProps } from './components/marker/Tag';

// Menu
export { Classic } from './components/menu/Classic';
export type { ClassicProps, MenuLink } from './components/menu/Classic';

// Navigation
export { BackLink } from './components/navigation/BackLink';
export type { BackLinkProps } from './components/navigation/BackLink';

// Page
export { PageShell } from './components/page/PageShell';
export type { PageShellProps } from './components/page/PageShell';

// Post
export { PostBody } from './components/post/PostBody';
export type { PostBodyProps } from './components/post/PostBody';
export { PostCard } from './components/post/PostCard';
export type { Post, PostCardProps } from './components/post/PostCard';
export { PostHeader } from './components/post/PostHeader';
export type { PostHeaderProps } from './components/post/PostHeader';
export { PostList } from './components/post/PostList';
export type { PostListProps } from './components/post/PostList';

// Sidebar
export { SidebarCollapsable } from './components/sidebar/SidebarCollapsable';
export type { SidebarCollapsableProps, SidebarItem } from './components/sidebar/SidebarCollapsable';
export { SidebarIcon } from './components/sidebar/SidebarIcon';
export type { SidebarIconItem, SidebarIconProps } from './components/sidebar/SidebarIcon';

// Ticket
export { TicketHeader } from './components/ticket/TicketHeader';
export type { TicketHeaderProps } from './components/ticket/TicketHeader';

// Typograph
export { TypographDivider } from './components/typograph/TypographDivider';
export type { TypographDividerProps } from './components/typograph/TypographDivider';

// Layout e tipografia do site
export { CONTAINER, SECTION, TEXT, SURFACE, OUTLINE, ACTION } from './components/layout-tokens';
export { Section, Container } from './components/section/Section';
export type { SectionProps, ContainerProps } from './components/section/Section';
export { SectionHeader } from './components/section/SectionHeader';
export type { SectionHeaderProps } from './components/section/SectionHeader';
export { Html } from './components/section/Html';
export type { RichText } from './components/section/Html';

// Tema
export { THEME_SCRIPT } from './components/theme/themeScript';
export { ThemeToggle, ThemeSwitcher } from './components/theme/ThemeToggle';
export type { ThemeToggleProps, ThemeSwitcherProps } from './components/theme/ThemeToggle';

// Seções do site
export { BannerPhoto, PhotoFigure } from './components/banner/BannerPhoto';
export type { BannerPhotoProps, Photo } from './components/banner/BannerPhoto';
export { BannerHeading } from './components/banner/BannerHeading';
export type { BannerHeadingProps } from './components/banner/BannerHeading';
export { BannerBox } from './components/banner/BannerBox';
export type { BannerBoxProps, LinkAction } from './components/banner/BannerBox';
export { ContentSplit } from './components/content/ContentSplit';
export type { ContentSplitProps } from './components/content/ContentSplit';
export { AccordionList } from './components/accordion/AccordionList';
export type { AccordionListProps, AccordionItem } from './components/accordion/AccordionList';
export { CardGrid } from './components/card/CardGrid';
export type { CardGridProps, CardGridItem } from './components/card/CardGrid';
export { CardColumns } from './components/card/CardColumns';
export type { CardColumnsProps, CardColumnsItem } from './components/card/CardColumns';
export { TeamGrid } from './components/card/TeamGrid';
export type { TeamGridProps, TeamMember } from './components/card/TeamGrid';
export { ContactCards, contactItems } from './components/contact/ContactCards';
export type { ContactCardsProps, ContactItem } from './components/contact/ContactCards';
export { FormSplit } from './components/form/FormSplit';
export type { FormSplitProps, FormField } from './components/form/FormSplit';
export { MediaSplit } from './components/media/MediaSplit';
export type { MediaSplitProps, Stat } from './components/media/MediaSplit';
export { PricingTable } from './components/pricing/PricingTable';
export type { PricingTableProps, PricingPlan } from './components/pricing/PricingTable';
export { Testimonials } from './components/testimonial/Testimonials';
export type { TestimonialsProps, Testimonial } from './components/testimonial/Testimonials';
export { TechGrid, TechSection, TECH_ICONS } from './components/tech/TechGrid';
export type { TechGridProps, TechSectionProps, Tech, TechCategory, TechIconKey } from './components/tech/TechGrid';
export { SiteHeader } from './components/menu/SiteHeader';
export type { SiteHeaderProps, SiteNavItem } from './components/menu/SiteHeader';
export { InlineMenu } from './components/menu/InlineMenu';
export type { InlineMenuProps } from './components/menu/InlineMenu';
export { NavGroups } from './components/menu/NavGroups';
export type { NavGroupsProps, NavGroup } from './components/menu/NavGroups';

// Status
export { STATUS_LEVELS, worstLevel } from './components/status/levels';
export type { StatusLevel, StatusLevelStyle } from './components/status/levels';
export { StatusBadge, StatusIndicator } from './components/status/StatusBadge';
export type { StatusBadgeProps, StatusIndicatorProps } from './components/status/StatusBadge';
export { UptimeBar } from './components/status/UptimeBar';
export type { UptimeBarProps, UptimeDay } from './components/status/UptimeBar';
export { StatusServices, StatusServiceRow } from './components/status/StatusServices';
export type { StatusServicesProps, StatusService } from './components/status/StatusServices';
export { StatusOverall } from './components/status/StatusOverall';
export type { StatusOverallProps } from './components/status/StatusOverall';
export { IncidentCard, IncidentHistory } from './components/status/IncidentCard';
export type { Incident, IncidentUpdate, IncidentCardProps, IncidentHistoryProps } from './components/status/IncidentCard';

// Blog
export { PostLink } from './components/post/PostLink';
export type { PostLinkProps } from './components/post/PostLink';
export { BackToTop } from './components/navigation/BackToTop';
export type { BackToTopProps } from './components/navigation/BackToTop';

// Layouts
export { SiteShell } from './components/layout/site/SiteShell';
export type { SiteShellProps } from './components/layout/site/SiteShell';
export { StatusShell } from './components/layout/status/StatusShell';
export type { StatusShellProps } from './components/layout/status/StatusShell';
export { BlogShell } from './components/layout/blog/BlogShell';
export type { BlogShellProps } from './components/layout/blog/BlogShell';
export { CardShowcase } from './components/card/CardShowcase';
export type { CardShowcaseProps, ShowcaseItem } from './components/card/CardShowcase';

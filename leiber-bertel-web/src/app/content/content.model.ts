/**
 * Typed portfolio content. The data lives in `content.<lang>.ts`; components only render it.
 * Spec: docs/specs/redesign.md, sections 4 (information architecture) and 5 (content).
 */

/** Where a number comes from. A metric without a source does not compile. */
export type MetricSource = 'cv' | 'owner';

export interface Metric {
  /** Short figure as displayed, e.g. "−60 %". */
  readonly value: string;
  /** What the figure measures, in one short phrase. */
  readonly label: string;
  readonly source: MetricSource;
}

export type HeroMetric = Metric;

/** Month precision, `YYYY-MM`. */
export type YearMonth = `${number}-${number}`;

/*
 * UI strings (link labels, section titles, buttons) live in the i18n JSON files, never here.
 * Links carry only `kind` and `url`; the UI shows the label from `LINK_LABEL_KEYS[kind]`.
 */

export type ProfileLinkKind = 'linkedin' | 'github' | 'twitter' | 'platzi' | 'cv';

export interface ProfileLink {
  readonly kind: ProfileLinkKind;
  readonly url: string;
}

export interface Profile {
  /** Display name for the H1. */
  readonly name: string;
  /** Full legal name, for metadata (JSON-LD `Person`). */
  readonly fullName: string;
  readonly role: string;
  readonly valuePhrase: string;
  /** At most 4 technologies shown in the hero (spec §4). */
  readonly heroStack: readonly string[];
  readonly currentCompany: { readonly name: string; readonly since: YearMonth };
  readonly location: string;
  readonly availability: string;
  readonly links: readonly ProfileLink[];
  /** How to reach the owner. There is deliberately no email channel (owner decision). */
  readonly contactChannels: readonly ContactChannel[];
}

export type ContactChannel = 'linkedin' | 'form';

export type CaseLinkKind = 'app-store' | 'play-store' | 'repo' | 'demo';

export interface CaseLink {
  readonly kind: CaseLinkKind;
  readonly url: string;
  /** Only when it is real content (e.g. a product name), never a generic UI word. */
  readonly label?: string;
}

export type LinkKind = ProfileLinkKind | CaseLinkKind;

/** i18n key of the visible label for each link kind. */
export const LINK_LABEL_KEYS: Readonly<Record<LinkKind, string>> = {
  linkedin: 'LINKS.LINKEDIN',
  github: 'LINKS.GITHUB',
  twitter: 'LINKS.TWITTER',
  platzi: 'LINKS.PLATZI',
  cv: 'LINKS.CV',
  'app-store': 'LINKS.APP_STORE',
  'play-store': 'LINKS.PLAY_STORE',
  repo: 'LINKS.REPO',
  demo: 'LINKS.DEMO',
};

/** i18n key shown instead of a company name for own projects (`origin: 'own'`). */
export const OWN_PROJECT_LABEL_KEY = 'WORK.OWN_PROJECT';

export interface Screenshot {
  readonly src: string;
  readonly alt: string;
}

export type CaseOrigin = 'work' | 'own';

/** Why a case has no links or screenshots: an internal project, or an app shared only as an APK. */
export type Confidentiality = 'internal' | 'apk';

/** i18n key of the note shown for each kind of confidential case. */
export const CONFIDENTIALITY_NOTE_KEYS: Readonly<Record<Confidentiality, string>> = {
  internal: 'CASE.CONFIDENTIALITY.INTERNAL',
  apk: 'CASE.CONFIDENTIALITY.APK',
};

interface CaseStudyBase {
  /** URL segment for `/{lang}/work/{slug}`: lowercase, digits and single hyphens. */
  readonly slug: string;
  readonly title: string;
  /** `null` for own projects: the UI shows `OWN_PROJECT_LABEL_KEY`. */
  readonly company: string | null;
  readonly origin: CaseOrigin;
  /** Shown in "Selected work" on the home page. */
  readonly featured: boolean;
  readonly context: string;
  readonly problem: string;
  readonly role: string;
  readonly decisions: readonly string[];
  readonly stack: readonly string[];
  /** `null` while the result is not documented yet. */
  readonly result: string | null;
  readonly metric?: Metric;
}

/** Public case: may show links (store, repo, demo), and screenshots once the owner allows them. */
export interface PublicCaseStudy extends CaseStudyBase {
  readonly public: true;
  readonly links: readonly CaseLink[];
  /** Owner permission to show screenshots. `screenshots` must stay empty while it is `false`. */
  readonly screenshotsAllowed: boolean;
  readonly screenshots: readonly Screenshot[];
}

/** Confidential case: description only, never links or screenshots. */
export interface ConfidentialCaseStudy extends CaseStudyBase {
  readonly public: false;
  readonly links: readonly [];
  readonly screenshotsAllowed: false;
  readonly screenshots: readonly [];
  readonly confidentiality: Confidentiality;
}

export type CaseStudy = PublicCaseStudy | ConfidentialCaseStudy;

export interface ExperienceEntry {
  readonly company: string;
  readonly role: string;
  readonly location?: string;
  readonly start: YearMonth;
  /** `null` = current job. */
  readonly end: YearMonth | null;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly metric?: Metric;
}

export interface StackGroup {
  readonly domain: string;
  readonly items: readonly string[];
}

export interface TeachingEntry {
  readonly title: string;
  readonly organization: string;
  /** Free text period (e.g. "2024 – 2025"); `null` when not documented. */
  readonly period: string | null;
  readonly description: string;
}

export interface PortfolioContent {
  readonly profile: Profile;
  readonly heroMetrics: readonly HeroMetric[];
  readonly cases: readonly CaseStudy[];
  readonly experience: readonly ExperienceEntry[];
  readonly stack: readonly StackGroup[];
  readonly teaching: readonly TeachingEntry[];
}

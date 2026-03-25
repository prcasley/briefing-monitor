/**
 * Mirrored filter logic from Woodmont Industrial News Briefing.
 * Keep in sync with: Woodmont-Industrial-News-Briefing/src/server/newsletter-filters.ts
 *                     Woodmont-Industrial-News-Briefing/src/shared/region-data.ts
 */

import {
    TARGET_REGIONS, CRE_COMPANY_NAMES, MAJOR_EXCLUDE_REGIONS, INTERNATIONAL_EXCLUDE,
    EXCLUDE_POLITICAL, EXCLUDE_NON_INDUSTRIAL, RELEVANT_KEYWORDS,
    TRANSACTION_ACTION_WORDS, APPROVED_DOMAINS, REGIONAL_SOURCES,
    EXCLUDE_CITIES_EXTRA,
} from './region-data.js';

// ---------- Types ----------
export interface Article {
    id: string;
    title: string;
    url?: string;
    link?: string;
    source?: string;
    date_published?: string;
    pubDate?: string;
    date_modified?: string;
    fetchedAt?: string;
    description?: string;
    content_text?: string;
    content_html?: string;
    summary?: string;
    category?: string;
    regions?: string[];
    _source?: { name?: string; website?: string };
    [key: string]: any;
}

export interface ValidationResult {
    article: Article;
    isIndustrial: boolean;
    industrialReason: string;
    regionResult: 'target' | 'excluded' | 'national' | 'unknown';
    regionDetail: string;
    isFresh: boolean;
    daysOld: number;
    isPolitical: boolean;
    hasNonIndustrial: boolean;
    nonIndustrialMatch?: string;
    flags: string[];
}

// ---------- Helpers ----------
const TARGET_REGIONS_GEO = TARGET_REGIONS.filter(r => !CRE_COMPANY_NAMES.includes(r));

const SUBSTRING_COLLISIONS: Array<{ target: string; exclude: string }> = [];
for (const t of TARGET_REGIONS_GEO) {
    for (const e of MAJOR_EXCLUDE_REGIONS) {
        if (e.includes(t) && e !== t) {
            SUBSTRING_COLLISIONS.push({ target: t, exclude: e });
        }
    }
}

function countRegionMatches(text: string): [number, number] {
    let geoTargetCount = TARGET_REGIONS_GEO.reduce((count, r) => count + (text.split(r).length - 1), 0);
    const excludeCount = MAJOR_EXCLUDE_REGIONS.reduce((count, r) => count + (text.split(r).length - 1), 0);

    for (const { target, exclude } of SUBSTRING_COLLISIONS) {
        const excludeHits = text.split(exclude).length - 1;
        if (excludeHits > 0) {
            geoTargetCount -= excludeHits;
        }
    }

    return [Math.max(0, geoTargetCount), excludeCount];
}

function containsAny(text: string, keywords: string[]): boolean {
    return keywords.some(kw => text.includes(kw));
}

function getText(article: Article): string {
    return `${article.title || ''} ${article.description || article.content_text || article.content_html || ''} ${article.summary || ''}`.toLowerCase();
}

function getTextUpper(article: Article): string {
    return `${article.title || ''} ${article.description || article.content_text || article.content_html || ''} ${article.summary || ''}`.toUpperCase();
}

// ---------- Industrial check (mirrors isStrictlyIndustrial) ----------
export function checkIndustrial(text: string): { pass: boolean; reason: string } {
    const lower = text.toLowerCase();

    const hasNonIndustrial = EXCLUDE_NON_INDUSTRIAL.some(kw => lower.includes(kw));
    if (hasNonIndustrial) {
        const matchedNonIndustrial = EXCLUDE_NON_INDUSTRIAL.find(kw => lower.includes(kw))!;
        const STRONG_INDUSTRIAL = [
            'warehouse', 'logistics center', 'distribution center', 'fulfillment center',
            'manufacturing facility', 'cold storage', 'industrial park', 'loading dock',
            'industrial outdoor storage', 'flex space', 'cross-dock',
        ];
        if (!STRONG_INDUSTRIAL.some(kw => lower.includes(kw))) {
            return { pass: false, reason: `Non-industrial: "${matchedNonIndustrial}"` };
        }
    }

    const CORE_INDUSTRIAL = [
        'industrial', 'warehouse', 'logistics', 'distribution', 'manufacturing',
        'cold storage', 'last-mile', 'last mile', 'industrial outdoor storage',
        'fulfillment', 'flex space', 'spec industrial', 'industrial park', 'loading dock',
        'data center', 'cross-dock', 'cross dock', 'build-to-suit', 'vacancy rate',
    ];
    if (CORE_INDUSTRIAL.some(kw => lower.includes(kw))) {
        const industrialOnly = lower.includes('industrial') &&
            !CORE_INDUSTRIAL.filter(kw => kw !== 'industrial').some(kw => lower.includes(kw));
        if (industrialOnly) {
            const hasCRESignal = /\b(warehouse|lease|sold|acquired|sq\.?\s*ft|square feet|acres|property|building|facility|site|sites|development|tenant|portfolio|zoning|asset|assets|market|report|sector|demand|outlook|recovery|real estate|investor|investment|rent|cap rate|occupancy|ops|operations|leaders|users|space)\b/i.test(lower);
            if (!hasCRESignal) return { pass: false, reason: '"industrial" alone without CRE signal' };
        }
        return { pass: true, reason: 'Core industrial keyword' };
    }

    const SUPPLY_CHAIN_KEYWORDS = [
        'supply chain', 'freight', 'trucking', 'shipping', 'cargo',
        'e-commerce', 'ecommerce', 'automation', 'autonomous', 'robotics',
    ];
    if (SUPPLY_CHAIN_KEYWORDS.some(kw => lower.includes(kw))) {
        const hasPhysicalAsset = /\b(warehouse|facility|building|distribution|fulfillment|logistics center|port|terminal|yard|dock|fleet|carrier|3pl|drayage|intermodal|cold chain|inventory|trailer|unload|delivery|deliveries|operations|last.?mile)\b/i.test(lower);
        if (hasPhysicalAsset) return { pass: true, reason: 'Supply chain + physical asset' };
        return { pass: false, reason: 'Supply chain/tech without physical asset context' };
    }

    const CRE_MACRO = [
        'interest rate', 'federal reserve', 'fed ', 'inflation', 'capital markets',
        'cap rate', 'noi', 'vacancy', 'absorption', 'rent growth',
        'commercial real estate', 'cre', 'reit', 'cmbs',
        'construction cost', 'labor cost', 'insurance cost',
        'reshoring', 'nearshoring', 'onshoring',
    ];
    if (CRE_MACRO.some(kw => lower.includes(kw))) return { pass: true, reason: 'CRE macro keyword' };

    const CRE_DEAL_SIGNALS = [
        'for lease', 'for sale', 'for sublease', 'on the market',
        'acquisition', 'acquired', 'disposition', 'sold', 'purchased', 'sale of',
        'square feet', 'sq ft', 'sq. ft', 'acres',
        'zoning', 'rezoning', 'entitlement',
        'economic development', ' eda ',
    ];
    if (CRE_DEAL_SIGNALS.some(kw => lower.includes(kw))) return { pass: true, reason: 'CRE deal signal' };

    const GENERIC_DEAL_WORDS = ['leasing', 'lease', 'tenant', 'landlord'];
    if (GENERIC_DEAL_WORDS.some(kw => lower.includes(kw))) {
        const hasIndustrialContext = /\b(warehouse|industrial|logistics|distribution|manufacturing|fulfillment|cold storage|flex space|commercial real estate|cre)\b/i.test(lower);
        const hasStrongPropertySignal = /\b(sq\.?\s*ft|square feet|acres)\b/i.test(lower);
        if (hasIndustrialContext || hasStrongPropertySignal) return { pass: true, reason: 'Generic deal + industrial context' };
    }

    const CRE_FIRMS = [
        'newmark', 'jll', 'cbre', 'cushman', 'colliers', 'blackstone',
        'prologis', 'bridge industrial', 'nai ', 'naiop', 'sior', 'ccim',
        'costar', 'avison young', 'marcus & millichap',
        'eastdil', 'walker & dunlop', 'berkadia',
    ];
    const CRE_ROLES = [
        'brokerage', 'broker', 'development', 'redevelopment', 'developer',
        'portfolio', 'asset', 'property',
        'vice president', 'managing director', 'principal',
    ];
    if (CRE_FIRMS.some(kw => lower.includes(kw)) && CRE_ROLES.some(kw => lower.includes(kw))) {
        return { pass: true, reason: 'CRE firm + role' };
    }

    return { pass: false, reason: 'No industrial/CRE signal found' };
}

// ---------- Region checks ----------
export function checkRegion(article: Article): { result: 'target' | 'excluded' | 'national' | 'unknown'; detail: string } {
    const text = getTextUpper(article);
    const url = (article.url || article.link || '').toLowerCase();

    // International
    const intlMatch = INTERNATIONAL_EXCLUDE.find(term => text.includes(term));
    if (intlMatch) return { result: 'excluded', detail: `International: "${intlMatch}"` };

    // Domain check
    let domainOk = true;
    try {
        const hostname = new URL(url).hostname.replace('www.', '');
        domainOk = APPROVED_DOMAINS.some(d => hostname.includes(d));
    } catch { /* skip */ }

    const isFromRegionalSource = REGIONAL_SOURCES.some(s => url.includes(s));
    const [geoTargetCount, excludeCount] = countRegionMatches(text);

    // Extra exclude cities (for isNotExcludedRegion check)
    const extraExcludeCount = EXCLUDE_CITIES_EXTRA.reduce((count, r) => count + (text.split(r).length - 1), 0);
    const totalExclude = excludeCount + extraExcludeCount;

    if (isFromRegionalSource) {
        if (excludeCount > geoTargetCount && excludeCount >= 1) {
            return { result: 'excluded', detail: `Regional source but exclude(${excludeCount}) > target(${geoTargetCount})` };
        }
        return { result: 'target', detail: `Regional source (${url.split('/')[2] || url})` };
    }

    if (geoTargetCount > 0 && geoTargetCount >= totalExclude) {
        return { result: 'target', detail: `Target region mentions(${geoTargetCount}) >= exclude(${totalExclude})` };
    }

    if (totalExclude > 0 && geoTargetCount === 0) {
        const excludeMatch = [...MAJOR_EXCLUDE_REGIONS, ...EXCLUDE_CITIES_EXTRA].find(r => text.includes(r));
        return { result: 'excluded', detail: `Excluded region: "${excludeMatch}" (no target mentions)` };
    }

    if (totalExclude > geoTargetCount) {
        return { result: 'excluded', detail: `Exclude(${totalExclude}) > target(${geoTargetCount})` };
    }

    if (geoTargetCount === 0 && totalExclude === 0) {
        return { result: 'national', detail: 'No region mentions — national/macro article' };
    }

    return { result: 'unknown', detail: `target=${geoTargetCount}, exclude=${totalExclude}` };
}

// ---------- Freshness ----------
export function checkFreshness(article: Article): { isFresh: boolean; daysOld: number } {
    const dateStr = article.date_published || article.pubDate || article.date_modified || article.fetchedAt;
    if (!dateStr) return { isFresh: false, daysOld: -1 };
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return { isFresh: false, daysOld: -1 };
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const daysOld = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    return { isFresh: daysOld <= 1, daysOld };
}

// ---------- Deal threshold ----------
export function checkDealThreshold(text: string): { meetsSF: boolean; meetsDollar: boolean; sizeSF: number | null; priceMillion: number | null } {
    const upperText = text.toUpperCase();
    const sfMatch = upperText.match(/(\d{1,3}(?:,\d{3})*|\d+)\s*(?:SF|SQ\.?\s*FT|SQUARE\s*FEET)/i);
    let sizeSF: number | null = null;
    if (sfMatch) sizeSF = parseInt(sfMatch[1].replace(/,/g, ''));

    const dollarMatch = upperText.match(/\$(\d{1,3}(?:,\d{3})*(?:\.\d+)?)\s*(?:MILLION|M\b)/i);
    let priceMillion: number | null = null;
    if (dollarMatch) priceMillion = parseFloat(dollarMatch[1].replace(/,/g, ''));

    const bigDollarMatch = upperText.match(/\$(\d{2,3}(?:,\d{3}){2,})/);
    if (!priceMillion && bigDollarMatch) {
        const rawAmount = parseInt(bigDollarMatch[1].replace(/,/g, ''));
        if (rawAmount >= 10000000) priceMillion = rawAmount / 1000000;
    }

    return {
        meetsSF: sizeSF !== null && sizeSF >= 50000,
        meetsDollar: priceMillion !== null && priceMillion >= 10,
        sizeSF,
        priceMillion
    };
}

// ---------- Full validation ----------
export function validateArticle(article: Article): ValidationResult {
    const text = getText(article);
    const textUpper = getTextUpper(article);
    const flags: string[] = [];

    // Industrial check
    const industrial = checkIndustrial(text);

    // Political check
    const isPolitical = containsAny(text, EXCLUDE_POLITICAL);
    if (isPolitical) flags.push('POLITICAL');

    // Non-industrial check
    const nonIndustrialMatch = EXCLUDE_NON_INDUSTRIAL.find(kw => text.includes(kw));
    const hasNonIndustrial = !!nonIndustrialMatch;
    if (hasNonIndustrial && industrial.pass) flags.push(`NON_INDUSTRIAL_OVERRIDE: "${nonIndustrialMatch}"`);
    if (hasNonIndustrial && !industrial.pass) flags.push(`NON_INDUSTRIAL: "${nonIndustrialMatch}"`);

    // Region check
    const region = checkRegion(article);

    // Freshness
    const freshness = checkFreshness(article);

    // Substring collision warnings
    const substringCollisions = findSubstringCollisions(textUpper);
    if (substringCollisions.length > 0) {
        flags.push(`SUBSTRING_COLLISION: ${substringCollisions.join(', ')}`);
    }

    // Category vs filter mismatch
    if (article.category === 'relevant' && !industrial.pass) {
        flags.push('CATEGORY_MISMATCH: categorized "relevant" but fails industrial check');
    }
    if (article.category === 'transactions' && region.result === 'excluded') {
        flags.push('REGION_MISMATCH: categorized "transactions" but in excluded region');
    }

    if (!industrial.pass) flags.push(`NOT_INDUSTRIAL: ${industrial.reason}`);

    return {
        article,
        isIndustrial: industrial.pass,
        industrialReason: industrial.reason,
        regionResult: region.result,
        regionDetail: region.detail,
        isFresh: freshness.isFresh,
        daysOld: freshness.daysOld,
        isPolitical,
        hasNonIndustrial,
        nonIndustrialMatch: nonIndustrialMatch || undefined,
        flags,
    };
}

function findSubstringCollisions(text: string): string[] {
    const collisions: string[] = [];
    for (const { target, exclude } of SUBSTRING_COLLISIONS) {
        if (text.includes(exclude) && text.includes(target)) {
            collisions.push(`"${target}" inside "${exclude}"`);
        }
    }
    // Check common false positives like ", MA" in "MANUFACTURING"
    if (text.includes('MANUFACTURING') && text.includes(', MA')) {
        const maCount = text.split(', MA').length - 1;
        const mfgCount = text.split('MANUFACTURING').length - 1;
        if (maCount <= mfgCount) collisions.push('", MA" is substring of "MANUFACTURING"');
    }
    if (text.includes('LANDS') && text.includes(', LA')) {
        const laCount = text.split(', LA').length - 1;
        const landsCount = (text.match(/\bLANDS?\b/g) || []).length;
        if (laCount <= landsCount) collisions.push('", LA" is substring of "LANDS"');
    }
    return collisions;
}

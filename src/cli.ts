/**
 * Briefing Monitor CLI
 * Reads feed.json from Woodmont Industrial News Briefing and validates
 * every article against industrial + region filters, reporting issues.
 *
 * Usage:
 *   npx tsx src/cli.ts                  # standard report
 *   npx tsx src/cli.ts --verbose        # show every article
 *   npx tsx src/cli.ts --json           # output JSON report
 *   npx tsx src/cli.ts --path /custom   # custom feed.json location
 */

import * as fs from 'fs';
import * as path from 'path';
import { validateArticle, checkDealThreshold, type Article, type ValidationResult } from './filters.js';

// ── Config ──────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const verbose = args.includes('--verbose');
const jsonOutput = args.includes('--json');
const customPath = args.includes('--path') ? args[args.indexOf('--path') + 1] : null;

const BRIEFING_REPO = customPath || path.resolve(process.cwd(), '../Woodmont-Industrial-News-Briefing');
const FEED_PATH = path.join(BRIEFING_REPO, 'docs', 'feed.json');
const RAW_FEED_PATH = path.join(BRIEFING_REPO, 'docs', 'raw-feed.json');

// ── Colors (ANSI) ───────────────────────────────────────────────────
const c = {
    reset: '\x1b[0m',
    bold: '\x1b[1m',
    dim: '\x1b[2m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m',
    white: '\x1b[37m',
    bgRed: '\x1b[41m',
    bgGreen: '\x1b[42m',
    bgYellow: '\x1b[43m',
};

// ── Load feed ───────────────────────────────────────────────────────
if (!fs.existsSync(FEED_PATH)) {
    console.error(`${c.red}Feed not found: ${FEED_PATH}${c.reset}`);
    console.error(`Make sure the Woodmont-Industrial-News-Briefing repo is at: ${BRIEFING_REPO}`);
    process.exit(1);
}

const feedData = JSON.parse(fs.readFileSync(FEED_PATH, 'utf-8'));
const articles: Article[] = (feedData.items || []).map((a: any) => ({
    ...a,
    link: a.url || a.link,
    pubDate: a.date_published || a.pubDate,
    description: a.content_text || a.content_html || a.description || a.summary || '',
    source: a._source?.name || a.source || '',
}));

// Load raw feed for comparison
let rawArticleCount = 0;
if (fs.existsSync(RAW_FEED_PATH)) {
    const rawData = JSON.parse(fs.readFileSync(RAW_FEED_PATH, 'utf-8'));
    rawArticleCount = (rawData.items || []).length;
}

// ── Run validation ──────────────────────────────────────────────────
const results: ValidationResult[] = articles.map(a => validateArticle(a));

// ── Categorize ──────────────────────────────────────────────────────
const today = new Date();
today.setHours(0, 0, 0, 0);
const todayStr = today.toISOString().split('T')[0];

const todayArticles = results.filter(r => {
    const d = r.article.date_published || r.article.pubDate;
    return d && d.startsWith(todayStr);
});

const industrialPass = results.filter(r => r.isIndustrial);
const industrialFail = results.filter(r => !r.isIndustrial);
const regionTarget = results.filter(r => r.regionResult === 'target');
const regionExcluded = results.filter(r => r.regionResult === 'excluded');
const regionNational = results.filter(r => r.regionResult === 'national');
const political = results.filter(r => r.isPolitical);
const flagged = results.filter(r => r.flags.length > 0);
const fresh = results.filter(r => r.isFresh);
const stale = results.filter(r => r.daysOld > 2);

// By category
const byCategory: Record<string, ValidationResult[]> = {};
for (const r of results) {
    const cat = r.article.category || 'uncategorized';
    (byCategory[cat] ??= []).push(r);
}

// ── JSON output ─────────────────────────────────────────────────────
if (jsonOutput) {
    const report = {
        generated: new Date().toISOString(),
        feedPath: FEED_PATH,
        summary: {
            total: results.length,
            rawTotal: rawArticleCount,
            filteredOut: rawArticleCount > 0 ? rawArticleCount - results.length : null,
            today: todayArticles.length,
            industrial: industrialPass.length,
            notIndustrial: industrialFail.length,
            targetRegion: regionTarget.length,
            excludedRegion: regionExcluded.length,
            national: regionNational.length,
            political: political.length,
            fresh: fresh.length,
            stale: stale.length,
            flagged: flagged.length,
        },
        byCategory: Object.fromEntries(
            Object.entries(byCategory).map(([cat, items]) => [cat, {
                total: items.length,
                industrial: items.filter(r => r.isIndustrial).length,
                excluded: items.filter(r => r.regionResult === 'excluded').length,
            }])
        ),
        flaggedArticles: flagged.map(r => ({
            title: r.article.title,
            category: r.article.category,
            source: r.article.source,
            date: r.article.date_published || r.article.pubDate,
            flags: r.flags,
            industrialReason: r.industrialReason,
            regionDetail: r.regionDetail,
        })),
        todayArticles: todayArticles.map(r => ({
            title: r.article.title,
            category: r.article.category,
            source: r.article.source,
            isIndustrial: r.isIndustrial,
            industrialReason: r.industrialReason,
            regionResult: r.regionResult,
            regionDetail: r.regionDetail,
        })),
    };

    // Also write to docs for the dashboard
    const docsDir = path.join(process.cwd(), 'docs');
    if (!fs.existsSync(docsDir)) fs.mkdirSync(docsDir, { recursive: true });
    fs.writeFileSync(path.join(docsDir, 'report.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
    process.exit(0);
}

// ── CLI Report ──────────────────────────────────────────────────────
console.log('');
console.log(`${c.bold}${c.cyan}  BRIEFING MONITOR${c.reset}`);
console.log(`${c.dim}  Woodmont Industrial News Briefing - Filter Validation${c.reset}`);
console.log(`${c.dim}  Feed: ${FEED_PATH}${c.reset}`);
console.log(`${c.dim}  Generated: ${new Date().toLocaleString()}${c.reset}`);
console.log('');

// ── Freshness status ────────────────────────────────────────────────
const newestDate = articles.reduce((max, a) => {
    const d = a.date_published || a.pubDate;
    return d && d > max ? d : max;
}, '');
const newestDaysOld = newestDate ? Math.floor((Date.now() - new Date(newestDate).getTime()) / (1000 * 60 * 60 * 24)) : -1;
const freshnessIcon = newestDaysOld === 0 ? `${c.bgGreen}${c.white} FRESH ${c.reset}` :
    newestDaysOld === 1 ? `${c.bgYellow}${c.white} 1 DAY OLD ${c.reset}` :
        `${c.bgRed}${c.white} ${newestDaysOld} DAYS OLD ${c.reset}`;

console.log(`  ${c.bold}FEED FRESHNESS${c.reset}  ${freshnessIcon}  Newest: ${newestDate?.split('T')[0] || 'unknown'}`);
console.log('');

// ── Summary table ───────────────────────────────────────────────────
console.log(`  ${c.bold}SUMMARY${c.reset}`);
console.log(`  ${'─'.repeat(50)}`);
const pad = (s: string, n: number) => s.padEnd(n);
const num = (n: number, total: number) => {
    const pct = total > 0 ? Math.round(n / total * 100) : 0;
    return `${String(n).padStart(4)}  (${String(pct).padStart(3)}%)`;
};

console.log(`  ${pad('Total articles in feed', 30)} ${c.bold}${String(results.length).padStart(4)}${c.reset}`);
if (rawArticleCount > 0) {
    console.log(`  ${pad('Raw articles (pre-filter)', 30)} ${String(rawArticleCount).padStart(4)}`);
    console.log(`  ${pad('Filtered out by build', 30)} ${String(rawArticleCount - results.length).padStart(4)}`);
}
console.log(`  ${pad("Today's articles", 30)} ${c.bold}${String(todayArticles.length).padStart(4)}${c.reset}`);
console.log('');
console.log(`  ${c.green}${pad('Industrial (pass)', 30)}${c.reset} ${num(industrialPass.length, results.length)}`);
console.log(`  ${c.red}${pad('Not industrial (fail)', 30)}${c.reset} ${num(industrialFail.length, results.length)}`);
console.log('');
console.log(`  ${c.green}${pad('Target region (NJ/PA/FL)', 30)}${c.reset} ${num(regionTarget.length, results.length)}`);
console.log(`  ${c.red}${pad('Excluded region', 30)}${c.reset} ${num(regionExcluded.length, results.length)}`);
console.log(`  ${c.blue}${pad('National/macro', 30)}${c.reset} ${num(regionNational.length, results.length)}`);
console.log('');
console.log(`  ${c.yellow}${pad('Flagged articles', 30)}${c.reset} ${num(flagged.length, results.length)}`);
console.log(`  ${c.red}${pad('Political (should exclude)', 30)}${c.reset} ${num(political.length, results.length)}`);
console.log(`  ${pad('Stale (>2 days old)', 30)} ${num(stale.length, results.length)}`);
console.log(`  ${'─'.repeat(50)}`);
console.log('');

// ── By category ─────────────────────────────────────────────────────
console.log(`  ${c.bold}BY CATEGORY${c.reset}`);
console.log(`  ${'─'.repeat(60)}`);
console.log(`  ${pad('Category', 20)} ${pad('Total', 8)} ${pad('Industrial', 12)} ${pad('Excluded', 10)}`);
console.log(`  ${'─'.repeat(60)}`);
for (const [cat, items] of Object.entries(byCategory).sort((a, b) => b[1].length - a[1].length)) {
    const indCount = items.filter(r => r.isIndustrial).length;
    const exclCount = items.filter(r => r.regionResult === 'excluded').length;
    const indColor = indCount === items.length ? c.green : c.yellow;
    const exclColor = exclCount > 0 ? c.red : c.green;
    console.log(`  ${pad(cat, 20)} ${pad(String(items.length), 8)} ${indColor}${pad(String(indCount), 12)}${c.reset} ${exclColor}${pad(String(exclCount), 10)}${c.reset}`);
}
console.log(`  ${'─'.repeat(60)}`);
console.log('');

// ── Today's articles ────────────────────────────────────────────────
if (todayArticles.length > 0) {
    console.log(`  ${c.bold}TODAY'S ARTICLES (${todayStr})${c.reset}`);
    console.log(`  ${'─'.repeat(80)}`);
    for (const r of todayArticles) {
        const indIcon = r.isIndustrial ? `${c.green}IND${c.reset}` : `${c.red}NON${c.reset}`;
        const regIcon = r.regionResult === 'target' ? `${c.green}TGT${c.reset}` :
            r.regionResult === 'excluded' ? `${c.red}EXC${c.reset}` :
                `${c.blue}NAT${c.reset}`;
        const title = (r.article.title || '').substring(0, 55);
        const cat = (r.article.category || '?').substring(0, 12);
        console.log(`  ${indIcon} ${regIcon} ${c.dim}${pad(cat, 13)}${c.reset} ${title}`);
        if (r.flags.length > 0) {
            for (const flag of r.flags) {
                console.log(`       ${c.yellow}! ${flag}${c.reset}`);
            }
        }
    }
    console.log(`  ${'─'.repeat(80)}`);
    console.log('');
}

// ── Flagged articles ────────────────────────────────────────────────
if (flagged.length > 0) {
    console.log(`  ${c.bold}${c.yellow}FLAGGED ARTICLES (${flagged.length})${c.reset}`);
    console.log(`  ${'─'.repeat(80)}`);
    for (const r of flagged) {
        const title = (r.article.title || '').substring(0, 60);
        const date = (r.article.date_published || r.article.pubDate || '').split('T')[0];
        console.log(`  ${c.yellow}>${c.reset} ${title}`);
        console.log(`    ${c.dim}${date} | ${r.article.category} | ${r.article.source}${c.reset}`);
        for (const flag of r.flags) {
            console.log(`    ${c.yellow}! ${flag}${c.reset}`);
        }
        console.log('');
    }
    console.log(`  ${'─'.repeat(80)}`);
    console.log('');
}

// ── Non-industrial articles in feed (potential leaks) ────────────────
if (industrialFail.length > 0 && !verbose) {
    console.log(`  ${c.bold}${c.red}NON-INDUSTRIAL IN FEED (${industrialFail.length} — potential filter leaks)${c.reset}`);
    console.log(`  ${'─'.repeat(80)}`);
    for (const r of industrialFail.slice(0, 15)) {
        const title = (r.article.title || '').substring(0, 60);
        console.log(`  ${c.red}x${c.reset} ${title}`);
        console.log(`    ${c.dim}Reason: ${r.industrialReason}${c.reset}`);
    }
    if (industrialFail.length > 15) {
        console.log(`  ${c.dim}  ... and ${industrialFail.length - 15} more${c.reset}`);
    }
    console.log(`  ${'─'.repeat(80)}`);
    console.log('');
}

// ── Verbose: all articles ───────────────────────────────────────────
if (verbose) {
    console.log(`  ${c.bold}ALL ARTICLES (${results.length})${c.reset}`);
    console.log(`  ${'─'.repeat(90)}`);
    for (const r of results) {
        const indIcon = r.isIndustrial ? `${c.green}IND${c.reset}` : `${c.red}NON${c.reset}`;
        const regIcon = r.regionResult === 'target' ? `${c.green}TGT${c.reset}` :
            r.regionResult === 'excluded' ? `${c.red}EXC${c.reset}` :
                r.regionResult === 'national' ? `${c.blue}NAT${c.reset}` :
                    `${c.dim}???${c.reset}`;
        const freshIcon = r.isFresh ? `${c.green}*${c.reset}` : ` `;
        const title = (r.article.title || '').substring(0, 50);
        const cat = (r.article.category || '?').substring(0, 12);
        const date = (r.article.date_published || r.article.pubDate || '').split('T')[0];
        console.log(`  ${freshIcon} ${indIcon} ${regIcon} ${c.dim}${pad(date, 11)}${c.reset} ${pad(cat, 13)} ${title}`);
    }
    console.log(`  ${'─'.repeat(90)}`);
}

// ── Health score ────────────────────────────────────────────────────
const industrialRate = results.length > 0 ? industrialPass.length / results.length : 0;
const noExcludedLeaks = regionExcluded.length === 0;
const noPolitical = political.length === 0;
const hasFreshContent = newestDaysOld <= 1;

let healthScore = 0;
if (industrialRate >= 0.95) healthScore += 25;
else if (industrialRate >= 0.85) healthScore += 15;
else if (industrialRate >= 0.70) healthScore += 5;
if (noExcludedLeaks) healthScore += 25;
else if (regionExcluded.length <= 2) healthScore += 15;
if (noPolitical) healthScore += 25;
else if (political.length <= 1) healthScore += 15;
if (hasFreshContent) healthScore += 25;
else if (newestDaysOld <= 2) healthScore += 15;

const healthColor = healthScore >= 80 ? c.green : healthScore >= 50 ? c.yellow : c.red;
const healthLabel = healthScore >= 80 ? 'HEALTHY' : healthScore >= 50 ? 'NEEDS ATTENTION' : 'ISSUES DETECTED';

console.log('');
console.log(`  ${c.bold}HEALTH SCORE: ${healthColor}${healthScore}/100 — ${healthLabel}${c.reset}`);
console.log('');

// Also generate JSON report for dashboard
const docsDir = path.join(process.cwd(), 'docs');
if (!fs.existsSync(docsDir)) fs.mkdirSync(docsDir, { recursive: true });
const report = {
    generated: new Date().toISOString(),
    feedPath: FEED_PATH,
    healthScore,
    summary: {
        total: results.length,
        rawTotal: rawArticleCount,
        today: todayArticles.length,
        industrial: industrialPass.length,
        notIndustrial: industrialFail.length,
        targetRegion: regionTarget.length,
        excludedRegion: regionExcluded.length,
        national: regionNational.length,
        political: political.length,
        fresh: fresh.length,
        stale: stale.length,
        flagged: flagged.length,
        newestDate,
        newestDaysOld,
    },
    byCategory: Object.fromEntries(
        Object.entries(byCategory).map(([cat, items]) => [cat, {
            total: items.length,
            industrial: items.filter(r => r.isIndustrial).length,
            excluded: items.filter(r => r.regionResult === 'excluded').length,
        }])
    ),
    articles: results.map(r => ({
        title: r.article.title,
        id: r.article.id,
        category: r.article.category,
        source: r.article.source,
        date: r.article.date_published || r.article.pubDate,
        url: r.article.url || r.article.link,
        isIndustrial: r.isIndustrial,
        industrialReason: r.industrialReason,
        regionResult: r.regionResult,
        regionDetail: r.regionDetail,
        isFresh: r.isFresh,
        daysOld: r.daysOld,
        isPolitical: r.isPolitical,
        hasNonIndustrial: r.hasNonIndustrial,
        flags: r.flags,
    })),
};
fs.writeFileSync(path.join(docsDir, 'report.json'), JSON.stringify(report, null, 2));
console.log(`  ${c.dim}Report saved to docs/report.json${c.reset}`);
console.log('');

/**
 * Build script — generates report.json and confirms the dashboard is ready.
 *
 * Usage:
 *   npx tsx src/build-dashboard.ts
 *
 * This runs the full CLI validation in JSON mode and writes docs/report.json,
 * which the dashboard (docs/index.html) reads at runtime.
 */

import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

const docsDir = path.join(process.cwd(), 'docs');
const reportPath = path.join(docsDir, 'report.json');
const dashboardPath = path.join(docsDir, 'index.html');

// Ensure docs/ exists
if (!fs.existsSync(docsDir)) {
    fs.mkdirSync(docsDir, { recursive: true });
}

console.log('Building Briefing Monitor dashboard...\n');

// Run the CLI in JSON mode — this writes docs/report.json
try {
    execSync('npx tsx src/cli.ts --json', { stdio: 'inherit' });
} catch {
    // cli.ts writes the file and exits; non-zero exit is expected when flagged articles exist
}

if (!fs.existsSync(reportPath)) {
    console.error('ERROR: report.json was not generated. Check that the feed is accessible.');
    process.exit(1);
}

const report = JSON.parse(fs.readFileSync(reportPath, 'utf-8'));
const { summary, healthScore } = report;

console.log('\n── Dashboard Build Complete ─────────────────────────────');
console.log(`  Health score : ${healthScore}/100`);
console.log(`  Total articles: ${summary.total}`);
console.log(`  Industrial    : ${summary.industrial} (${summary.total > 0 ? Math.round(summary.industrial / summary.total * 100) : 0}%)`);
console.log(`  Flagged       : ${summary.flagged}`);
console.log(`  Report path   : ${reportPath}`);
console.log(`  Dashboard     : ${dashboardPath}`);
console.log('─────────────────────────────────────────────────────────\n');
console.log('Open docs/index.html in a browser (or serve docs/) to view the dashboard.');

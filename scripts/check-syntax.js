// @ts-check
/**
 * Static syntax & ISTQB 3-layer TAF architecture guard (JavaScript).
 * Verifies:
 * 1. Every .js source file parses cleanly (`node --check`).
 * 2. Dependency rules: tests -> fixtures/helpers(pages,data) -> helpers/core.
 * 3. Zero SUT knowledge inside helpers/core/.
 * 4. Stability rules: zero waitForTimeout(), zero manual browser.newPage() in specs,
 *    zero hardcoded localhost URLs outside helpers/core/env.js and sample-automation-website/.
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const TARGET_DIRS = ['tests', 'fixtures', 'helpers', 'scripts', 'sample-automation-website'];
const ROOT_FILES = ['playwright.config.js'];

/**
 * Recursively collects .js files under a directory.
 * @param {string} dirPath
 * @returns {string[]}
 */
function collectJsFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  /** @type {string[]} */
  const files = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectJsFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.js')) {
      files.push(fullPath);
    }
  }
  return files;
}

/** @type {string[]} */
const files = [
  ...ROOT_FILES.map((f) => path.join(ROOT, f)).filter((f) => fs.existsSync(f)),
  ...TARGET_DIRS.flatMap((dir) => collectJsFiles(path.join(ROOT, dir))),
];

/** @type {string[]} */
const errors = [];

for (const filePath of files) {
  const relPath = path.relative(ROOT, filePath).replace(/\\/g, '/');

  // 1. Node syntax check
  const res = spawnSync(process.execPath, ['--check', filePath], { encoding: 'utf8' });
  if (res.status !== 0) {
    errors.push(`[SYNTAX] ${relPath}: ${(res.stderr || '').trim()}`);
    continue;
  }

  const content = fs.readFileSync(filePath, 'utf8');

  // Skip architecture checks on this script itself and the sample SUT app
  if (relPath === 'scripts/check-syntax.js' || relPath.startsWith('sample-automation-website/')) {
    continue;
  }

  // 2. Stability & locator guards across all testware
  if (/\bwaitForTimeout\s*\(/.test(content)) {
    errors.push(`[STABILITY] ${relPath}: Forbidden waitForTimeout() call detected.`);
  }
  if (/locator\s*\(\s*['"`](xpath=|\/\/|\(\/\/)/i.test(content)) {
    errors.push(`[LOCATOR] ${relPath}: XPath selector detected; use user-facing Playwright locators.`);
  }

  // 3. Layer 1 rules (tests/)
  if (relPath.startsWith('tests/')) {
    if (/require\s*\(\s*['"][^'"]*helpers\/core/.test(content)) {
      errors.push(`[LAYER] ${relPath}: Layer 1 (tests/) must not import Layer 3 (helpers/core/) directly.`);
    }
    if (/require\s*\(\s*['"][^'"]*\.spec\.js['"]\s*\)/.test(content)) {
      errors.push(`[PLAYWRIGHT] ${relPath}: Test spec must not import another test spec.`);
    }
    if (/\bbrowser\.newPage\s*\(/.test(content)) {
      errors.push(`[STABILITY] ${relPath}: Avoid manual browser.newPage(); use Playwright fixtures for automatic artifacts.`);
    }
    if (/https?:\/\/localhost/i.test(content)) {
      errors.push(`[CONFIG] ${relPath}: Hardcoded localhost URL belongs in helpers/core/env.js / playwright.config.js.`);
    }
    if (/\bpage\.locator\s*\(/.test(content)) {
      errors.push(`[LOCATOR] ${relPath}: Raw page.locator() belongs in Layer 2 POMs, not Layer 1 specs.`);
    }
  }

  // 4. Layer 2 rules (fixtures/, helpers/pages/, helpers/data/)
  if (
    relPath.startsWith('fixtures/') ||
    relPath.startsWith('helpers/pages/') ||
    relPath.startsWith('helpers/data/')
  ) {
    if (/require\s*\(\s*['"][^'"]*tests\//.test(content)) {
      errors.push(`[LAYER] ${relPath}: Layer 2 must not import Layer 1 (tests/).`);
    }
    if (/https?:\/\/localhost/i.test(content)) {
      errors.push(`[CONFIG] ${relPath}: Hardcoded localhost URL belongs in helpers/core/env.js.`);
    }
  }

  // 4b. POM locator standard: allow page.locator('#<container>') only for region/modal scoping
  if (relPath.startsWith('helpers/pages/')) {
    const locatorCalls = [...content.matchAll(/(\w+)\.locator\s*\(\s*['"`]([^'"`]+)['"`]\s*\)/g)];
    for (const [, receiver, selector] of locatorCalls) {
      const isContainerScope = receiver === 'page' && /^#[a-zA-Z][\w-]*$/.test(selector);
      if (!isContainerScope) {
        errors.push(
          `[LOCATOR] ${relPath}: Non-container CSS locator "${receiver}.locator('${selector}')" — prefer getByRole/getByLabel/getByPlaceholder/getByText/getByTestId.`
        );
      }
    }
  }

  // 5. Layer 3 rules (helpers/core/) — zero SUT knowledge
  if (relPath.startsWith('helpers/core/')) {
    if (/require\s*\(\s*['"][^'"]*(tests|fixtures|helpers\/pages|helpers\/data)/.test(content)) {
      errors.push(`[LAYER] ${relPath}: Layer 3 (helpers/core/) must not depend on Layer 1 or Layer 2.`);
    }
    if (/(timeline|mypage|itemDetailsModal|shippingAddress|Nexus Shop)/i.test(content)) {
      errors.push(`[LAYER] ${relPath}: Layer 3 (helpers/core/) must remain SUT-independent.`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Static & architecture check failed (${errors.length} issue(s)):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`Static & architecture check passed (${files.length} JS files verified).`);

// @ts-check
/**
 * Layer 3 — Core Environment Configuration Loader (SUT-independent).
 * Centralizes environment variables so addresses and runtime settings live in one place.
 */

const os = require('os');
const path = require('path');

const DEFAULT_PORT = 3000;

/**
 * Resolves Playwright's artifact output directory.
 * Avoids intermittent Windows OneDrive sync locks (`EPERM: rmdir test-results`) locally.
 * @param {boolean} isCI
 * @returns {string}
 */
function resolveOutputDir(isCI) {
  if (process.env.PW_OUTPUT_DIR) {
    return process.env.PW_OUTPUT_DIR;
  }
  const cwd = process.cwd();
  if (process.platform === 'win32' && !isCI && /onedrive/i.test(cwd)) {
    return path.join(os.tmpdir(), 'playwright-results', path.basename(cwd));
  }
  return 'test-results';
}

/**
 * Returns normalized runtime environment settings.
 * @returns {{ baseURL: string, port: number, isCI: boolean, workers: number, outputDir: string }}
 */
function getEnvConfig() {
  const isCI = Boolean(process.env.CI);
  const parsedPort = Number.parseInt(process.env.PORT || '', 10);
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : DEFAULT_PORT;
  const parsedWorkers = Number.parseInt(process.env.PW_WORKERS || '', 10);
  const workers = Number.isFinite(parsedWorkers) && parsedWorkers > 0 ? parsedWorkers : (isCI ? 2 : 4);
  const rawBaseURL = (process.env.BASE_URL || `http://localhost:${port}`).trim();
  const baseURL = rawBaseURL.replace(/\/+$/, '');

  return {
    baseURL,
    port,
    isCI,
    workers,
    outputDir: resolveOutputDir(isCI),
  };
}

module.exports = { getEnvConfig };

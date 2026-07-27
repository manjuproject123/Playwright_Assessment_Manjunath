/**
 * constants.ts
 * Central registry for all URLs, messages, and timeouts.
 * Never hardcode strings in test files — import from here.
 */

export const BASE_URL = process.env.BASE_URL || 'https://the-internet.herokuapp.com';
export const SUCCESS_MESSAGE = 'You logged into a secure area!';

// ─── Base URLs ────────────────────────────────────────────────────────────────
export const BASE_URLS = {
  LOGIN: `${BASE_URL}/login`,
  UPLOAD: `${BASE_URL}/upload`,
  TEXT_BOX: 'https://demoqa.com/text-box',
  WEB_TABLES: 'https://demoqa.com/webtables',
  PRODUCTS: 'https://automationexercise.com',
} as const;

// ─── Expected UI Messages ─────────────────────────────────────────────────────
export const MESSAGES = {
  LOGIN_SUCCESS: SUCCESS_MESSAGE,
  FILE_UPLOADED: 'File Uploaded!',
} as const;

// ─── Timeouts (ms) ────────────────────────────────────────────────────────────
export const TIMEOUTS = {
  DEFAULT: 15000,
  NAVIGATION: 20000,
  AD_HEAVY: 20000, // automationexercise.com is ad-heavy
  POLL: 500, // short polling delay for table filters
} as const;

/**
 * global-setup.ts
 * Runs once before the entire test suite.
 *   1. Validates PostgreSQL connectivity
 *   2. Verifies required seed data exists
 *   3. Logs environment information
 */
import { FullConfig } from '@playwright/test';
import { db } from './utils/db';
import { Logger } from './utils/logger';

async function globalSetup(config: FullConfig): Promise<void> {
  Logger.info('═══════════════════════════════════════════════════════');
  Logger.info('  GLOBAL SETUP — Playwright Assessment Framework');
  Logger.info('═══════════════════════════════════════════════════════');

  // ── 1. Environment info ──────────────────────────────────────────────────
  Logger.info(`Workers      : ${config.workers}`);
  Logger.info(`Projects     : ${config.projects.map(p => p.name).join(', ')}`);
  Logger.info(`Headed       : ${process.env.HEADLESS === 'false' ? 'YES' : 'NO'}`);

  // ── 2. PostgreSQL connectivity check ─────────────────────────────────────
  try {
    Logger.info('Verifying PostgreSQL connection...');
    const result = await db.query('SELECT NOW() AS server_time');
    Logger.success(`PostgreSQL connected — server time: ${result.rows[0].server_time}`);
  } catch (error) {
    Logger.error('PostgreSQL connection failed. Ensure the database is running and .env is configured.', error);
    throw error;
  }

  // ── 3. Verify seed data ──────────────────────────────────────────────────
  try {
    const userCheck = await db.getLoginUser();
    if (!userCheck) {
      throw new Error('Seed user "tomsmith" not found. Run: psql -f database/sample_data.sql');
    }
    Logger.success(`Seed user verified: ${userCheck.username}`);

    const employeeCheck = await db.getEmployeeByEmail('jane.smith@example.com');
    if (!employeeCheck) {
      throw new Error('Seed employee "jane.smith@example.com" not found. Run: psql -f database/sample_data.sql');
    }
    Logger.success(`Seed employee verified: ${employeeCheck.first_name} ${employeeCheck.last_name}`);
  } catch (error) {
    Logger.error('Seed data verification failed.', error);
    throw error;
  }

  // ── 4. Close setup connection ────────────────────────────────────────────
  await db.close();
  Logger.info('Global setup complete ✔');
  Logger.info('═══════════════════════════════════════════════════════');
}

export default globalSetup;

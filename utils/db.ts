import { Pool, QueryResult, QueryResultRow } from 'pg';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Ensure env variables are loaded
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'playwright_assessment',
  max: 10, // maximum number of clients in the pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const db = {
  /**
   * Run a generic database query.
   */
  async query<T extends QueryResultRow = QueryResultRow>(text: string, params?: any[]): Promise<QueryResult<T>> {
    return await pool.query<T>(text, params);
  },

  /**
   * Fetch a random employee from the database for TextBox testing.
   */
  async getRandomEmployee() {
    const res = await pool.query('SELECT * FROM employees ORDER BY random() LIMIT 1');
    return res.rows[0];
  },

  /**
   * Fetch a specific employee by email.
   */
  async getEmployeeByEmail(email: string) {
    const res = await pool.query('SELECT * FROM employees WHERE email = $1', [email]);
    return res.rows[0];
  },

  /**
   * Fetch credentials for login automation.
   */
  async getLoginUser() {
    const res = await pool.query('SELECT * FROM users WHERE username = $1 LIMIT 1', ['tomsmith']);
    return res.rows[0];
  },

  /**
   * Log execution history for the given test metadata.
   */
  async insertExecutionHistory(testName: string, status: string, durationMs: number, browser: string): Promise<void> {
    const queryText = `
      INSERT INTO execution_history (test_name, status, execution_time, browser, date)
      VALUES ($1, $2, $3, $4, NOW())
    `;
    await pool.query(queryText, [testName, status, durationMs, browser]);
  },

  /**
   * Close the pool database connection client.
   */
  async close(): Promise<void> {
    await pool.end();
  }
};

import * as fs from 'fs';
import * as path from 'path';

const LOG_DIR = path.resolve(__dirname, '../logs');
const LOG_FILE = path.join(LOG_DIR, 'execution.log');

export class Logger {
  /**
   * Ensure directory for logs exists.
   */
  private static ensureLogDir() {
    if (!fs.existsSync(LOG_DIR)) {
      fs.mkdirSync(LOG_DIR, { recursive: true });
    }
  }

  /**
   * Log standard informational message.
   */
  static info(message: string) {
    this.log('INFO', message);
  }

  /**
   * Log successful operations.
   */
  static success(message: string) {
    this.log('SUCCESS', message);
  }

  /**
   * Log warning.
   */
  static warn(message: string) {
    this.log('WARN', message);
  }

  /**
   * Log error details.
   */
  static error(message: string, error?: any) {
    const errMsg = error ? `${message} - ${error.stack || error}` : message;
    this.log('ERROR', errMsg);
  }

  /**
   * Main logging output mechanism.
   */
  private static log(level: string, message: string) {
    const timestamp = new Date().toISOString();
    const formattedMessage = `[${timestamp}] [${level}] ${message}`;
    console.log(formattedMessage);
    
    try {
      this.ensureLogDir();
      fs.appendFileSync(LOG_FILE, formattedMessage + '\n', 'utf8');
    } catch (err) {
      console.error('Failed to write log file:', err);
    }
  }
}

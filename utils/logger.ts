/**
 * Application logger for secure and controlled diagnostic logging.
 * Prevents verbose logs and stack trace leak in production environments.
 */

const IS_PROD = process.env.NODE_ENV === 'production';

export interface LogReport {
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  message: string;
  code?: string;
  details?: string;
}

export const logger = {
  info(message: string, context?: any) {
    if (!IS_PROD) {
      console.log(`[INFO] [${new Date().toISOString()}] ${message}`, context || '');
    }
  },

  warn(message: string, context?: any) {
    if (!IS_PROD) {
      console.warn(`[WARN] [${new Date().toISOString()}] ${message}`, context || '');
    }
  },

  /**
   * Logs errors safely.
   * Filters out stack traces and verbose details in production.
   */
  error(err: Error | string, code: string = 'GENERIC_ERROR') {
    const timestamp = new Date().toISOString();
    const isString = typeof err === 'string';
    const message = isString ? err : err.message;
    
    // Construct safe report object
    const report: LogReport = {
      timestamp,
      level: 'error',
      message: message || 'An unexpected error occurred.',
      code
    };

    if (!IS_PROD) {
      // In development, log full error stack traces for debugging
      console.error(`[ERROR] [${timestamp}] [${code}] ${message}`, isString ? '' : err.stack);
      report.details = isString ? undefined : err.stack;
    } else {
      // In production, log a clean summary without stack traces
      console.error(`[SECURITY/ERROR] [${timestamp}] [${code}] ${message}`);
    }

    // Return the report (can be pushed to logging API like Sentry/Log Rocket)
    return report;
  }
};

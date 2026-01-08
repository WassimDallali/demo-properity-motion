/**
 * Logger utility for consistent logging throughout the application
 * Replaces console.error with structured logging
 */

enum LogLevel {
  ERROR = 'ERROR',
  WARN = 'WARN',
  INFO = 'INFO',
  DEBUG = 'DEBUG',
}

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  error?: Error;
  context?: Record<string, unknown>;
}

class Logger {
  private formatTimestamp(): string {
    return new Date().toISOString();
  }

  private formatLog(level: LogLevel, message: string, error?: Error, context?: Record<string, unknown>): string {
    const entry: LogEntry = {
      timestamp: this.formatTimestamp(),
      level,
      message,
      ...(error && { error }),
      ...(context && { context }),
    };

    return JSON.stringify(entry);
  }

  error(message: string, error?: Error, context?: Record<string, unknown>): void {
    const logMessage = this.formatLog(LogLevel.ERROR, message, error, context);
    console.error(logMessage);
    
    // In production, you might want to send to a logging service
    if (process.env.NODE_ENV === 'production' && error) {
      // TODO: Integrate with logging service (e.g., Sentry, LogRocket, etc.)
    }
  }

  warn(message: string, context?: Record<string, unknown>): void {
    const logMessage = this.formatLog(LogLevel.WARN, message, undefined, context);
    console.warn(logMessage);
  }

  info(message: string, context?: Record<string, unknown>): void {
    const logMessage = this.formatLog(LogLevel.INFO, message, undefined, context);
    console.log(logMessage);
  }

  debug(message: string, context?: Record<string, unknown>): void {
    if (process.env.NODE_ENV === 'development') {
      const logMessage = this.formatLog(LogLevel.DEBUG, message, undefined, context);
      console.log(logMessage);
    }
  }
}

export const logger = new Logger();
export default logger;


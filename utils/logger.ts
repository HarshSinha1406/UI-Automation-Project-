export class Logger {
  static info(message: string): void {
    console.log(`[${new Date().toISOString()}] [INFO] ${message}`);
  }

  static error(message: string, error?: unknown): void {
    if (error instanceof Error) {
      console.error(`[${new Date().toISOString()}] [ERROR] ${message} - ${error.message}`);
      return;
    }

    if (error !== undefined) {
      console.error(`[${new Date().toISOString()}] [ERROR] ${message}`, error);
      return;
    }

    console.error(`[${new Date().toISOString()}] [ERROR] ${message}`);
  }
}

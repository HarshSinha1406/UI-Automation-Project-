export class DateUtil {
  static getCurrentTimestamp(): string {
    return new Date().toISOString().replace(/[:.]/g, '-');
  }

  static formatDate(date: Date): string {
    return date.toISOString().split('T')[0] ?? '';
  }
}

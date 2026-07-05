export class RandomDataUtil {
  static getRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static getRandomString(length: number): string {
    const characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let value = '';

    for (let index = 0; index < length; index += 1) {
      value += characters.charAt(this.getRandomNumber(0, characters.length - 1));
    }

    return value;
  }

  static getRandomEmail(prefix = 'testuser'): string {
    const timestamp = Date.now();
    return `${prefix}${timestamp}@example.com`;
  }

  static getRandomPhoneNumber(): string {
    return `9${this.getRandomNumber(100000000, 999999999)}`;
  }

  static getRandomBoolean(): boolean {
    return Math.random() >= 0.5;
  }
}

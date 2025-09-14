import { Injectable } from '@nestjs/common';

@Injectable()
export abstract class HashingProvider {
  /**
   * Hash a password or buffer
   * @param password - The password or buffer to hash
   * @returns A promise that resolves to the hashed password as a string
   */
  abstract hashPassword(password: string | Buffer): Promise<string>;

  /**
   * Compare a plain password or buffer with a hashed password
   * @param password - The plain password or buffer to compare
   * @param hashedPassword - The hashed password to compare against
   * @returns A promise that resolves to true if the passwords match, false otherwise
   */
  abstract comparePassword(
    password: string | Buffer,
    hashedPassword: string,
  ): Promise<boolean>;
}

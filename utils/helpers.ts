import { v4 as uuidv4 } from 'uuid';
import { faker } from '@faker-js/faker';

export const helpers = {
  /**
   * Generate random UUID.
   */
  generateUUID(): string {
    return uuidv4();
  },

  /**
   * Generate random email address.
   */
  generateRandomEmail(): string {
    return faker.internet.email();
  },

  /**
   * Generate dummy Employee data.
   */
  generateEmployeeData() {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      age: faker.number.int({ min: 20, max: 65 }),
      salary: faker.number.int({ min: 30000, max: 150000 }),
      department: faker.helpers.arrayElement(['QA', 'Engineering', 'HR', 'Finance', 'Marketing']),
    };
  },

  /**
   * Asynchronous sleep/delay.
   */
  async delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
};

import { faker } from '@faker-js/faker';

export const testDataGenerator = {
  randomUsername: () => faker.internet.userName(),
  randomPassword: () => faker.internet.password(10),
  randomAccount: () => faker.finance.account(10),
  randomAmount: (min = 1, max = 10000) => faker.finance.amount(min, max, 2),
  randomDescription: () => faker.lorem.sentence(5),
  randomLongDescription: () => faker.lorem.paragraphs(2),
};

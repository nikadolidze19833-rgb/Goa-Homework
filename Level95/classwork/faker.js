import { faker } from '@faker-js/faker';

const user = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    birthDate: faker.date.birthdate().toLocaleDateString(),
    email: faker.internet.email(),
    gender: faker.person.sex()
};

console.log(user);
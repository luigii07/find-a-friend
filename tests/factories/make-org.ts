import { randomUUID } from 'node:crypto'
import { faker } from '@faker-js/faker'

interface Overwrite {
  password?: string
}

export function makeOrg(overwhite?: Overwrite) {
  return {
    id: randomUUID(),
    name: faker.company.name(),
    authorName: faker.person.fullName(),
    whatsapp: faker.phone.number(),
    email: faker.internet.email(),
    password: overwhite?.password ?? faker.internet.password(),
    cep: faker.location.zipCode(),
    street: faker.location.street(),
    city: faker.location.city(),
    neighborhood: faker.location.streetAddress(),
    state: faker.location.state(),
    latitude: faker.location.latitude(),
    longitude: faker.location.longitude(),
  }
}

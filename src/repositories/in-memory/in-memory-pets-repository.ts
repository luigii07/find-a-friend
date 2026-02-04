import { randomUUID } from 'node:crypto'
import type { Pet } from '../../../generated/prisma/browser'
import type { PetUncheckedCreateInput } from '../../../generated/prisma/models'
import type { FindAllParams, PetsRepository } from '../pets-repository'
import type { InMemoryOrgsRepository } from './in-memory-orgs-repository'

export class InMemoryPetsRepository implements PetsRepository {
  public items: Pet[] = []

  constructor(private orgsRepository: InMemoryOrgsRepository) {}

  async create(data: PetUncheckedCreateInput) {
    const pet = {
      ...data,
      id: data.id ?? randomUUID(),
    }

    this.items.push(pet)

    return pet
  }

  async findAll(params: FindAllParams) {
    const orgsByCity = this.orgsRepository.items.filter(
      (item) => item.city === params.city,
    )

    const pets = this.items
      .filter((item) => orgsByCity.some((org) => org.id === item.orgId))
      .filter((item) => (params.age ? item.age === params.age : true))
      .filter((item) => (params.size ? item.size === params.size : true))
      .filter((item) =>
        params.energyLevel ? item.energyLevel === params.energyLevel : true,
      )
      .filter((item) =>
        params.environment ? item.environment === params.environment : true,
      )

    return pets
  }

  async findById(id: string) {
    const pet = this.items.find((item) => item.id === id)

    if (!pet) {
      return null
    }

    return pet
  }
}

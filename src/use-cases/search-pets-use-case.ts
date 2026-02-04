import type { PetsRepository } from '@/repositories/pets-repository'
import type { Pet } from '../../generated/prisma/browser'

interface SearchPetsUseCaseRequest {
  city: string
  age?: string
  size?: string
  energyLevel?: string
  environment?: string
}

interface SearchPetsUseCaseResponde {
  pets: Pet[]
}

export class SearchPetsUseCase {
  constructor(private petsRepository: PetsRepository) {}

  async execute({
    city,
    age,
    size,
    energyLevel,
    environment,
  }: SearchPetsUseCaseRequest): Promise<SearchPetsUseCaseResponde> {
    const pets = await this.petsRepository.findAll({
      city,
      age,
      size,
      energyLevel,
      environment,
    })

    return {
      pets,
    }
  }
}

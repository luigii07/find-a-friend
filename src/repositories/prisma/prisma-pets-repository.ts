import { prisma } from '@/lib/prisma'
import type { PetUncheckedCreateInput } from '../../../generated/prisma/models'
import type { FindAllParams, PetsRepository } from '../pets-repository'

export class PrismaPetsRepository implements PetsRepository {
  async create(data: PetUncheckedCreateInput) {
    const pet = await prisma.pet.create({
      data,
    })

    return pet
  }

  async findAll(params: FindAllParams) {
    const pets = await prisma.pet.findMany({
      where: {
        org: {
          city: {
            contains: params.city,
            mode: 'insensitive',
          },
        },
        size: params.size,
        age: params.age,
        energyLevel: params.energyLevel,
        environment: params.environment,
      },
    })

    return pets
  }

  async findById(id: string) {
    const pet = await prisma.pet.findUnique({
      where: {
        id,
      },
    })

    return pet
  }
}

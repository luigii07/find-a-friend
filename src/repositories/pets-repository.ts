import type { Pet } from '../../generated/prisma/browser'
import type { Prisma } from '../../generated/prisma/client'

export interface FindAllParams {
  city: string
  age?: string
  size?: string
  energyLevel?: string
  environment?: string
}

export interface PetsRepository {
  create(data: Prisma.PetUncheckedCreateInput): Promise<Pet>
  findAll(params: FindAllParams): Promise<Pet[]>
  findById(id: string): Promise<Pet | null>
}

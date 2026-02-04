import type { Org, Prisma } from '../../generated/prisma/client'

export interface FindManyNearbyParams {
  longitude: number
  latitude: number
}

export interface OrgsRepository {
  create(data: Prisma.OrgCreateInput): Promise<Org>
  findByEmail(email: string): Promise<Org | null>
  findById(id: string): Promise<Org | null>
  findManyNearby(params: FindManyNearbyParams): Promise<Org[]>
}

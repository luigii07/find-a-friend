import { hash } from 'bcrypt'
import type { OrgsRepository } from '@/repositories/orgs-repository'
import type { Org } from '../../generated/prisma/client'
import { OrgAlreadyExistsError } from './errors/org-already-exists-error'

interface CreateOrgUseCaseRequest {
  name: string
  authorName: string
  whatsapp: string
  email: string
  password: string
  cep: string
  street: string
  city: string
  neighborhood: string
  state: string
  latitude: number
  longitude: number
}

interface CreateOrgUseCaseResponse {
  org: Org
}

export class CreateOrgUseCase {
  constructor(private orgsRepository: OrgsRepository) {}

  async execute({
    name,
    authorName,
    whatsapp,
    email,
    password,
    cep,
    street,
    city,
    neighborhood,
    state,
    latitude,
    longitude,
  }: CreateOrgUseCaseRequest): Promise<CreateOrgUseCaseResponse> {
    const existsOrg = await this.orgsRepository.findByEmail(email)

    if (existsOrg) {
      throw new OrgAlreadyExistsError()
    }

    const passwordHash = await hash(password, 6)

    const org = await this.orgsRepository.create({
      name,
      authorName,
      whatsapp,
      email,
      password: passwordHash,
      cep,
      street,
      city,
      neighborhood,
      state,
      latitude,
      longitude,
    })

    return {
      org,
    }
  }
}

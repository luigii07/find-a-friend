import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { app } from '@/app'
import { InMemoryOrgsRepository } from '@/repositories/in-memory/in-memory-orgs-repository'
import { makeOrg } from '../../tests/factories/make-org'
import { FetchNearbyOrgsUseCase } from './fetch-nearby-orgs-use-case'

describe('Fetch Nearby Orgs Use Case', () => {
  let orgsRepository: InMemoryOrgsRepository
  let sut: FetchNearbyOrgsUseCase

  beforeAll(async () => {
    app.ready()
  })

  afterAll(async () => {
    app.close()
  })

  beforeEach(() => {
    orgsRepository = new InMemoryOrgsRepository()
    sut = new FetchNearbyOrgsUseCase(orgsRepository)
  })

  it('should be able to search nearby orgs', async () => {
    const org = await orgsRepository.create(makeOrg())

    await sut.execute({
      userLatitude: org.latitude.toNumber(),
      userLongitude: org.longitude.toNumber(),
    })

    expect(orgsRepository.items).toHaveLength(1)
    expect(orgsRepository.items).toEqual([org])
  })
})

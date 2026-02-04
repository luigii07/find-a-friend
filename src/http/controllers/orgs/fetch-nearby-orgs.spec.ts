import request from 'supertest'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '@/app'
import { makeOrg } from '../../../../tests/factories/make-org'

describe('Fetch Nearby Orgs (e2e)', () => {
  beforeAll(async () => {
    app.ready()
  })

  afterAll(async () => {
    app.close()
  })

  it('should be able to fetch nearby orgs', async () => {
    const org = makeOrg()

    await request(app.server).post('/orgs').send(org)

    const response = await request(app.server)
      .get('/orgs')
      .query({
        latitude: org.latitude,
        longitude: org.longitude,
      })
      .send()

    expect(response.status).toBe(200)
    expect(response.body.orgs).toHaveLength(1)
    expect(response.body.orgs[0].name).toEqual(org.name)
  })
})

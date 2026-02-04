import request from 'supertest'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '@/app'
import { makeOrg } from '../../../../tests/factories/make-org'
import { makePet } from '../../../../tests/factories/make-pet'

describe('Create Pet (e2e)', () => {
  beforeAll(async () => {
    app.ready()
  })

  afterAll(async () => {
    app.close()
  })

  it('should be able create a pet', async () => {
    const org = makeOrg()

    await request(app.server).post('/orgs').send(org)

    const authReponse = await request(app.server).post('/sessions').send({
      email: org.email,
      password: org.password,
    })

    const response = await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet())

    expect(response.status).toBe(201)
    expect(response.body.pet).toEqual(
      expect.objectContaining({
        id: expect.any(String),
      }),
    )
  })
})

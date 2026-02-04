import request from 'supertest'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '@/app'
import { makeOrg } from '../../../../tests/factories/make-org'
import { makePet } from '../../../../tests/factories/make-pet'

describe('Get Pet (e2e)', () => {
  beforeAll(async () => {
    app.ready()
  })

  afterAll(async () => {
    app.close()
  })

  it('should get a pet', async () => {
    const org = makeOrg()

    await request(app.server).post('/orgs').send(org)

    const authReponse = await request(app.server).post('/sessions').send({
      email: org.email,
      password: org.password,
    })

    const createPetResponse = await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet())

    const getPetResponse = await request(app.server)
      .get(`/pets/${createPetResponse.body.pet.id}`)
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send()

    expect(getPetResponse.status).toBe(200)
    expect(getPetResponse.body.pet).toEqual(
      expect.objectContaining({
        id: expect.any(String),
      }),
    )
  })
})

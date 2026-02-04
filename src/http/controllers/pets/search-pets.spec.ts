import request from 'supertest'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '@/app'
import { makeOrg } from '../../../../tests/factories/make-org'
import { makePet } from '../../../../tests/factories/make-pet'

describe('Search Pets (e2e)', () => {
  beforeAll(async () => {
    app.ready()
  })

  afterAll(async () => {
    app.close()
  })

  it('should be able to search pets by city', async () => {
    const org = makeOrg()

    await request(app.server).post('/orgs').send(org)

    const authReponse = await request(app.server).post('/sessions').send({
      email: org.email,
      password: org.password,
    })

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet())

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet())

    const response = await request(app.server)
      .get('/pets')
      .query({ city: org.city })
      .send()

    expect(response.status).toBe(200)
    expect(response.body.pets).toHaveLength(2)
  })

  it('should be able to search pets without city', async () => {
    const response = await request(app.server).get('/pets').send()

    expect(response.status).toBe(400)
  })

  it('should be able to search pets by city and age', async () => {
    const org = makeOrg()

    await request(app.server).post('/orgs').send(org)

    const authReponse = await request(app.server).post('/sessions').send({
      email: org.email,
      password: org.password,
    })

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet())

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet({ age: '2' }))

    const response = await request(app.server)
      .get('/pets')
      .query({
        city: org.city,
        age: '2',
      })
      .send()

    expect(response.status).toBe(200)
    expect(response.body.pets).toHaveLength(1)
  })

  it('should be able to search pets by city and size', async () => {
    const org = makeOrg()

    await request(app.server).post('/orgs').send(org)

    const authReponse = await request(app.server).post('/sessions').send({
      email: org.email,
      password: org.password,
    })

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet({ size: 'medium' }))

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet({ size: 'small' }))

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet({ size: 'small' }))

    const response = await request(app.server)
      .get('/pets')
      .query({
        city: org.city,
        size: 'small',
      })
      .send()

    expect(response.status).toBe(200)
    expect(response.body.pets).toHaveLength(2)
  })

  it('should be able to search pets by city and energy level', async () => {
    const org = makeOrg()

    await request(app.server).post('/orgs').send(org)

    const authReponse = await request(app.server).post('/sessions').send({
      email: org.email,
      password: org.password,
    })

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet({ energyLevel: 'medium' }))

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet({ energyLevel: 'low' }))

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet({ energyLevel: 'low' }))

    const response = await request(app.server)
      .get('/pets')
      .query({
        city: org.city,
        energyLevel: 'low',
      })
      .send()

    expect(response.status).toBe(200)
    expect(response.body.pets).toHaveLength(2)
  })

  it('should be able to search pets by city and environment', async () => {
    const org = makeOrg()

    await request(app.server).post('/orgs').send(org)

    const authReponse = await request(app.server).post('/sessions').send({
      email: org.email,
      password: org.password,
    })

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet({ environment: 'outdoor' }))

    await request(app.server)
      .post('/pets')
      .set('Authorization', `Bearer ${authReponse.body.token}`)
      .send(makePet({ environment: 'indoor' }))

    const response = await request(app.server)
      .get('/pets')
      .query({
        city: org.city,
        environment: 'indoor',
      })
      .send()

    expect(response.status).toBe(200)
    expect(response.body.pets).toHaveLength(1)
  })

  it('should be able to search pets by city and all filters', async () => {
    const org = makeOrg()

    await request(app.server).post('/orgs').send(org)

    const authReponse = await request(app.server).post('/sessions').send({
      email: org.email,
      password: org.password,
    })

    const pets = [
      makePet({
        age: '1',
        size: 'small',
        energyLevel: 'low',
        environment: 'indoor',
      }),
      makePet({
        age: '2',
        size: 'medium',
        energyLevel: 'medium',
        environment: 'outdoor',
      }),
      makePet({
        age: '1',
        size: 'large',
        energyLevel: 'high',
        environment: 'indoor',
      }),
      makePet({
        age: '4',
        size: 'small',
        energyLevel: 'low',
        environment: 'outdoor',
      }),
      makePet({
        age: '5',
        size: 'medium',
        energyLevel: 'medium',
        environment: 'indoor',
      }),
    ]

    await Promise.all(
      pets.map((pet) =>
        request(app.server)
          .post('/pets')
          .set('Authorization', `Bearer ${authReponse.body.token}`)
          .send(pet),
      ),
    )

    let response = await request(app.server).get('/pets').query({
      city: org.city,
      age: '1',
      size: 'small',
      energyLevel: 'low',
      environment: 'indoor',
    })

    expect(response.body.pets).toHaveLength(1)

    response = await request(app.server).get('/pets').query({
      city: org.city,
      size: 'medium',
    })

    expect(response.body.pets).toHaveLength(2)

    response = await request(app.server).get('/pets').query({
      city: org.city,
      energyLevel: 'low',
    })

    expect(response.body.pets).toHaveLength(2)
  })
})

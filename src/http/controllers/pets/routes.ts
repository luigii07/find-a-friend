import type { FastifyInstance } from 'fastify'
import { verifyJwt } from '@/http/middlewares/verify-jwt'
import { create } from './create'
import { getPet } from './get-pet'
import { searchPets } from './search-pets'

export async function petsRoutes(app: FastifyInstance) {
  app.post('/pets', { onRequest: verifyJwt }, create)
  app.get('/pets', searchPets)
  app.get('/pets/:id', { onRequest: verifyJwt }, getPet)
}

import type { FastifyInstance } from 'fastify'
import { authenticate } from './authenticate'
import { create } from './create'
import { fetchNearbyOrgs } from './fetch-nearby-orgs'

export async function orgsRoutes(app: FastifyInstance) {
  app.post('/sessions', authenticate)

  app.post('/orgs', create)
  app.get('/orgs', fetchNearbyOrgs)
}

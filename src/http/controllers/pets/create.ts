import type { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { makeCreatePetUseCase } from '@/use-cases/factories/make-create-pet-use-case'

const createPetBodySchema = z.object({
  name: z.string(),
  about: z.string(),
  age: z.string(),
  size: z.string(),
  energyLevel: z.string(),
  environment: z.string(),
})

export async function create(request: FastifyRequest, reply: FastifyReply) {
  const data = createPetBodySchema.parse(request.body)

  const createPetUseCase = makeCreatePetUseCase()

  const orgId = request.user.sub

  const { pet } = await createPetUseCase.execute({
    ...data,
    orgId,
  })

  return reply.status(201).send({
    pet,
  })
}

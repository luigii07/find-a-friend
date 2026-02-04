import type { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { PetNotFoundError } from '@/use-cases/errors/pet-not-found-error'
import { makeGetPetUseCase } from '@/use-cases/factories/make-get-pet-use-case'

const getPetParamsSchema = z.object({
  id: z.string(),
})

export async function getPet(request: FastifyRequest, reply: FastifyReply) {
  const { id } = getPetParamsSchema.parse(request.params)

  const getPetUseCase = makeGetPetUseCase()

  try {
    const { pet } = await getPetUseCase.execute({
      id,
    })

    return reply.status(200).send({
      pet,
    })
  } catch (error) {
    if (error instanceof PetNotFoundError) {
      return reply.status(404).send({
        message: error.message,
      })
    }
  }
}

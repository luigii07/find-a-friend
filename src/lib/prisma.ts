import { env } from '@/env'
import { PrismaClient } from '../../generated/prisma/client'
import { PrismaPg } from '../../node_modules/@prisma/adapter-pg/dist'

export const schema =
  new URL(env.DATABASE_URL).searchParams.get('schema') || 'public'

export const adapter = new PrismaPg(
  { connectionString: env.DATABASE_URL },
  { schema },
)

export const prisma = new PrismaClient({
  adapter,
  log: env.NODE_ENV === 'dev' ? ['query'] : [],
})

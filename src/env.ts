import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  PORT: z.coerce.number({ message: 'Invalid port number.' }).positive(),
  DATABASE_URL: z.url({ message: 'Invalid URL database' }),
  NODE_ENV: z.enum(['dev', 'production', 'test']),
  JWT_SECRET: z.string().min(12),
})

const envSafe = envSchema.safeParse(process.env)

if (!envSafe.success) {
  console.log(
    `⚠️  Ivalid environment variables: ${envSafe.error.issues[0].message}`,
  )
  process.exit(1)
}

export const env = envSafe.data

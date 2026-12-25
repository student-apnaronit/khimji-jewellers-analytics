import dotenv from 'dotenv'

dotenv.config()

const port = Number.parseInt(process.env.PORT ?? '5000', 10)

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  PORT: Number.isNaN(port) ? 5000 : port,
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
}

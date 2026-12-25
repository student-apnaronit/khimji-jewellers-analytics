import { env } from '../config/env.js'

export function getHealthStatus() {
  return {
    status: 'ok',
    service: 'khimji-jewellers-analytics-api',
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
  }
}

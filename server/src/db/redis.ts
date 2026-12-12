import 'dotenv/config'
import Redis from 'ioredis'

export const connection = {
    host: '127.0.0.1',
    port: 4000
}

export const redis = new Redis(connection)
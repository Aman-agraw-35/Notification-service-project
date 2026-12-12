import {redis} from "../db/redis"

export type Channel = 'EMAIL' | 'SMS'

export type ProviderMode = 'HEALTHY' | 'SLOW' | 'FAIL'

export async function sendNotification(channel: Channel){

    const mode = await redis.get(  `provider:${channel}`)
    const delay = mode === 'SLOW' ? 2500:300

    await new Promise(resolve => setTimeout(resolve,delay))

    if(mode === 'FAIL'){
        throw new Error('503 service unavailable')
    
    }
}
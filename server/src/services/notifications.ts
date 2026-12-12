import {db} from '../db/knex';
import { notificationQueue } from '../queues/notification';
export interface NotificationInput{
    recipient: string  
    message: string 
    primary_channel: 'EMAIL' | 'SMS'
    fallback_channel: 'EMAIL' | 'SMS' | null
    delay_seconds: number
 }


 export async function createNotification(data: NotificationInput){
    const {delay_seconds, ...notification} = data

    const [id] = await db('notifications').insert({
        ...notification, 
        status: 'SCHEDULED',
        version: 1

    })
    await notificationQueue.add(
        'deliver',{
            jobId: `notification-${id}-1`,
            delay: delay_seconds *1000
        }
    )
    return {id, status: 'Subscribed'}
 }


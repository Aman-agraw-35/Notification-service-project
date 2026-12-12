import {Queue} from 'bullmq';
import {connection} from '../db/redis'

export const notificationQueue =
 new Queue('notifications',{
    connection
 })
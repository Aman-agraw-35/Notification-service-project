import { api } from './axios'
import type { NotificationInput } from '../types'


export async function scheduleNotification(data: NotificationInput){

    const response = await api.post('/notification', data)
    return response.data;
}
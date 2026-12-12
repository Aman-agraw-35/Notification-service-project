export type Channel = 'Email' | 'SMS';

export interface NotificationInput{
    recipient: string
    message: string 
    primary_channel: Channel
    fallback_channel: Channel | null 
    delay_seconds: number 
}
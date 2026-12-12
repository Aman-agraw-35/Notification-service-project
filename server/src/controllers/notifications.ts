import type {Request, Response, NextFunction} from 'express';

import {z} from 'zod'
import {createNotification} from '../services/notifications'

const schema = z.object({
 recipient: z.string().trim().min(1).max(255),
  message: z.string().trim().min(1).max(255),
 primary_channel: z.enum(['EMAIL','SMS']),
 fallback_channel: z.enum(['EMAIL','SMS']),
 delay_secends: z.number().int().min(0).max(25555555).default(0),

})

export async function scheduleNotification(
    req: Request,
    res: Response,
    next:NextFunction 
){
    try{
 
        const result = schema.safeParse(req.body);

        if(!result.success){
            res.status(400).json({
                errors: result.error.issues
            })
            return
        }
        const notification = await createNotification(result.data)

        res.status(202).json(notification)
    }catch(error){
      next(error)
    }
}
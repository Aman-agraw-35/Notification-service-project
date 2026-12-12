import { useMutation, useQueryClient } from "@tanstack/react-query";

import { scheduleNotification } from "../api/notifications";

import type { NotificationInput} from "../types"

export function useScheduleNotification(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: scheduleNotification,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey : ['notications']})
        }
    })
}

export function useBurstNotifications(){
      const queryClient = useQueryClient();
      return useMutation({
        mutationFn: async (data : NotificationInput) =>{
            const results = await Promise.allSettled(
               Array.from({length: 15} , () => scheduleNotification(data))
            )
            return results.filter(r => r.status === 'fulfilled').length
        },
        onSuccess: () => { 
            queryClient.invalidateQueries({ queryKey : ['notications']})
        }
    })
}
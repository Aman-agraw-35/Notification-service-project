import {useState} from 'react'
import type { FormEvent } from 'react'
import type { Channel, NotificationInput} from '..types'

import  { 
    useScheduleNotification,
    useBurstNotifications
} from '../hooks/useNotifications';


export default function ScheduleForm() {
  const [recipient, setRecipent] = useState('');
  const [message, setMessage]  = useState('');
  const [primary, setPrimary] = useState<Channel>('EMAIL')
  const [fallback, setFallback] = useState('')
  const [timing, setTiming] = useState('immediate')
  const [delay, setDelay] = useState(10)

  const schedule = useScheduleNotification();
  const burst = useBurstNotifications()

  const busy = schedule.isPending || burst.isPending
 
  function handleSubmit(e: FormEvent<HTMLFormElement>){
    e.preventDefault();

    burst.reset()

    const data: NotificationInput = {
        recipient,
        message,
        primary_channel: primary,
        fallback_channel: fallback? fallback as Channel : null,
        delay_seconds: timing === 'immediate' ? 0 :  delay 
    }
       schedule.mutate(data);
}

  function handleBurst(){
    

    schedule.reset()

    burst.mutate({
        recipient: 'check@example.com',
        message: 'Test messsage',
        primary_channel: 'Email',
        fallback_channel: 'SMS',
        delay_seconds:  0
    })
}



  
  return (
    <form
     onSubmit={handleSubmit}
     className="rounded-lg border bg-white p-6">
    <h2>Scheduele Notification</h2>
    <div className="">
    <label className="block mb-1">Recipient</label>
    <input 
    required
    value = {recipient}
    onChange={e => setRecipent(e.target.value)}
    className='w-full rounded border p-2'
    placeholder="Enter Recipient"/>
    </div>
    <div className="block mb-1">
       Message
    </div>
    <textarea 
    required
    className='w-full rounded border p-2'
    value = {message}
    placeholder='Your message'
    onChange= {e => setMessage(e.target.value)}
    row={3}/>

    <div className="grid gap-4 sm:grid-cols-2">
        <div className="w-full rounded border p-2">
            <label className='block mb-1'>
                Primary channel
            </label>
            <select 
             value={primary}
             onChange={ e => {
                setPrimary(e.target.value as Channel)
                setFallback('')
             }}>
             <option>Email</option>
             <option>SMS</option>
            </select>
        </div>
        <label className='bloack mb-1'>Fallback Channel</label>
        <select 
             value={primary}
             onChange={ e => {
                setFallback(e.target.value)
             }}
             className='w-full rounded border p-2'
             >
             <option value="">None</option>
             {
                primary === 'EMAIL' ? 
                   ( <option>SMS</option>) :( <option>Email</option>)
            }
    
            </select>
    </div>
    <div>
        <label className='block mb-1'>Delivery timings</label>
         <select 
             value={timing}
             onChange={ e => {
                setPrimary(e.target.value)
             }} 
             className='w-full rounded border p-2'>
             <option value="immediate">Email</option>
             <option value="delayed">Delayed</option>
            </select>
    </div> 

      {timing === 'delayed' && (
        <div>
        <label className="block mb-1">
        Delay in seconds
        </label>
        <input 
         type="number"
         min={1}
         required
         value ={delay}
         onChange={ e => setDelay(Number(e.target.value))}
         className='w-full rounded border p-2'/>
           </div>
      )}
      <div className="flex mt-2 flex-wrap gap-3">
        <button
        type = "submit"
        disabled={busy}
        className='rounded bg-black px-4 py-4 text-white'>
           { schedule.isPending ? 'Scheduling...' : 'Schedule Notification'}
        </button>
        <button
        type = "button"
        disabled={busy}
        onClick={handleBurst}
        className='rounded bg-black px-4 py-4 text-white'>
           { schedule.isSuccess && (
            <div className="text-green-800">Notification scheduled</div>
           )} Burst Send
        </button>

      </div>


    </form>
  )
}


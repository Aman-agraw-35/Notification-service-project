Used react to handle UI, axios and tanstack query for managing the api requests and server state.


Express handle api requests, zod is used for validation,knex manages database migrations
Although migrations were not created by me due to lack of time and I forgot mysql password 
But I have written the necessary code that makes it work

Redis and bullMQ has beed setup.
If primary provider falls, the worker attempts delivery through a secondary provider 
There is a version check too.

1)user submits the notification request from the UI
2)axios will send the request to the api server 
3)Zod will validate the requst
4)then the db operations will take place
5)knex will store the notifications to mySQL (not made migrations)
6) BullMq will add it to Redis 
7) If api returns 202, it is accepted
8) worker will pick the job
9) worker will check notification status and version (not done)
10) Processing 
11) Success --> delivery 
12) Failure --> try fallback
13) If again failed --> Failed
14) Delivery attempts and final status stored in MySQL(not done



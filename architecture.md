Used react to handle UI, axios and tanstack query for managing the api requests and server state.


Express handle api requests, zod is used for validation,knex manages database migrations
Although migrations were not created by me due to lack of time and I forgot mysql password 
But I have written the necessary code that makes it work

Redis and bullMQ has beed setup.
If primary provider falls, the worker attempts delivery through a secondary provider 
There is a version check too.


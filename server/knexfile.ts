import 'dotenv/config'
import type {Knex} from 'knex' ;

const config: Knex.Config = {
    client: 'mysql2',
    connection: { 
        host :  process.env.DB_HOST, 
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.PASSWORD,
        database: process.env.DB_NAME,
    },
    migrations: { 
        directory : './migrations'
    }
}

export default config
import 'dotenv/config'
import { mysql } from 'mysql2/promise'

export const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
})
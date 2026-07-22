import pkg from 'pg'
import dotenv from 'dotenv'
const { Pool } = pkg
dotenv.config()


const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
})

pool.on("connect", () => {
    console.log("Connection pool established with Database")
})
export default pool
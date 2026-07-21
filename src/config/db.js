import {Pool} from 'pg'

const pool = new Pool({
    user: 'postgres',
    password: 'MyNewPassword123',
    host: 'localhost',
    port: 5432,
    database: 'practice_db'
})


export default pool
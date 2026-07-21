import express from 'express'
import db from './db.js'

const app = express()

app.get('/', async(req, res) => {
    try {
        const result = await db.query('SELECT * from users')
        res.json(result.rows)
    } catch (error) {
        console.log(error)
    }
})

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
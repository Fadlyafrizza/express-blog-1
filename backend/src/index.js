import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import { db } from './lib/db';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors())

app.get('/', (req, res) => {
    db.query(`SELECT * FROM ausers`, (err, results) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json({message: results});
        }
    })
})

app.listen(PORT, () => {
    console.log(`App is runnnig on port : https://localhost:${PORT}`)
})
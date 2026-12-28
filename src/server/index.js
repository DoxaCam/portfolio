import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './database.js'
import Message from './models/Message.js'

dotenv.config()
connectDB()

const app = express()
app.use(cors())
app.use(express.json())

app.post('/api/contact', async (req, res) => {
  try {
    const message = await Message.create(req.body)
    res.status(201).json({ success: true, message })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

app.listen(5000, () => console.log('Server running on port 5000'))

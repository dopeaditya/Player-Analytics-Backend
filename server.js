import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './db.js'
import userRoutes from './routes/userRoutes.js'
import playerRoutes from './routes/playerRoutes.js'


const app = express()
dotenv.config()
connectDB()
app.use(express.json())
app.use(cors())

app.use('/users', userRoutes)
app.use('/players', playerRoutes)

const PORT = process.env.PORT

app.get('/', async(req,res)=>{res.send("Server started yeah")})

app.listen(PORT, ()=>{
    console.log(`Server Running Successfully on PORT ${PORT}`)
})
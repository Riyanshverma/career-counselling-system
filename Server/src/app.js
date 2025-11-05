import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import cookieParser from 'cookie-parser'
import authRoutes from './Routes/auth.routes.js'

dotenv.config({path: "../.env"})

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(cookieParser())

// Routes
app.use('/api/auth', authRoutes)

export { app }
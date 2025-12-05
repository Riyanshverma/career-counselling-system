import express from "express"
import cors from "cors"
import cookieParser from 'cookie-parser'
import bodyParser from "body-parser"

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type']
}))
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())
app.use(cookieParser())

import { authRoutes, testRoutes } from './Routes/index.js'
app.use('/user', authRoutes)
app.use('/user', testRoutes)

app.get("/", (req, res) => {
    res.status(200).json("Backend running...")
})

export { app }
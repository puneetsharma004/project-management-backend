import express from "express"
import cors from "cors"
const app = express()

app.use(express.json({ limit: "16kb" }))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public")) // this allows to set this part of our application that is globaly visible
//cors configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(',') || "http://localhost/5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

//import routes
import healthCheckRouter from "./routes/healthcheck.routes.js"
app.use("/api/v1/healthcheck", healthCheckRouter)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/instagram', (req, res)=>{
    res.send("Hello this is instagram")
})

export default app
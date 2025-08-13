import dotenv from "dotenv"
import app from "./app.js"
import connectDB from "./db/index.js"
dotenv.config({ path: './.env' })

const port = process.env.port || 3000


connectDB()
.then(()=>{
  app.listen(port, () => {
  console.log(`Server is listening on port http://localhost:${port}`)
})
})
.catch((error)=>{
  console.error("MonogoDB connetion error", error);
  process.exit(1)
})
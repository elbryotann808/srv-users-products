import express from "express"
import cors from "cors"

import routesUsers from "./routers/users.routes.js"

const app = express()

app.use(express.json())
app.use(cors())

app.use("/api", routesUsers)

export default app
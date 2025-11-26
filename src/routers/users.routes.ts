import { Router } from "express"
import * as ctrl from "../controllers/users.controller.js"

const router = Router()

router.get("/users", ctrl.getUsers)

export default router
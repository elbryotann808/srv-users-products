import { Router } from "express"
import * as ctrl from "../controllers/users.controller.js"

const router = Router()

router.post("/", ctrl.createUsers)
router.get("/", ctrl.getUsers)
router.get("/:id", ctrl.getUser)

export default router
import { Router } from "express"
import * as ctrl from "../controllers/users.controller.js"

const router = Router()

router.get("/", ctrl.getUsers)
router.get("/:id", ctrl.getUser)
router.post("/", ctrl.createUsers)

export default router
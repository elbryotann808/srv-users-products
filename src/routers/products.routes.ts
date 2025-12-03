import { Router } from "express";
import * as ctrl from "../controllers/products.controller"

const router = Router()

router.post("/", ctrl.createProducts)

export default router
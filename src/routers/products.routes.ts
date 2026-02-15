import { Router } from "express";
import * as ctrl from "../controllers/products.controller"

const router = Router()

router.post("/", ctrl.createProducts)
router.get("/", ctrl.getProducts)
router.get("/:id", ctrl.getProduct)

export default router
import { Router } from "express"
import { product } from "../Controller/productController";

const router=  Router()

router.get("/", product) 

export default router;
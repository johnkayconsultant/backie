import {Router} from "express";
import { user } from "../Controller/userController";



const router= Router ()

router.get("/", user)

export default router;
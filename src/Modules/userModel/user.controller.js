import {Router} from "express"
import * as userService from "./user.service.js"


const router = Router()


router.get("/",userService.getAllusers)
router.get("/:id",userService.getUser)
router.patch("/:id",userService.updateUser)
router.delete("/:id",userService.deleteUser)
router.post("/create",userService.createUser)

export default router
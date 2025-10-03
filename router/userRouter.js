import express, { Router } from "express";
import { addUser, showAddUser, showUserDetails } from "../controller/authController.js";

const router = express.Router()

router.get('/add',showAddUser)
router.post('/add',addUser)
router.get('/list',showUserDetails)
export default router
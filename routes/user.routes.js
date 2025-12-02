import express from 'express'
import { signup } from '../controllers/user.controllers'

const router = express.Router()

router.get('/',signup)

export default router
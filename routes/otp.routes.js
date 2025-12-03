import express from 'express'
import { sendOtp,verifyOtp } from '../controllers/otp.controllers.js'

const router = express.Router()

router.post('/sent',sendOtp)

router.post('/verify',verifyOtp)

export default router
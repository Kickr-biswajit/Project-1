import express from 'express'
import { checkUser, login,signup } from '../controllers/user.controllers.js'
import { protect } from '../middleware/protected.js'
import { otpGenerated, verifyOtp } from '../otp.js'

const router = express.Router()

router.post('/signup',signup)

router.post('/login',login)

router.get('/check',protect,checkUser)

router.post('/otp',otpGenerated)

router.post('/verify',verifyOtp)

export default router
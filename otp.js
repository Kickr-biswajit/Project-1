import User from './models/user.model.js'
import otpGenerator from 'otp-generator'
import nodemailer from 'nodemailer'

export const otpGenerated =async(req,res)=>{
    try {
        const {email} = req.body

        if(!email){
            return res.status(401).json({
                message:"Provide an email"
            })
        }
        const otp = otpGenerator.generate(6, {
                uppercaseAlphabates:false,
                SpecialChars:false
            })

        let user = await User.findOne({email})

            user.otp=otp
            await user.save()

            const transporter = nodemailer.createTransport({
             service:'gmail',
             auth:{
             user:'biswajit.nayak@kickrtechnology.com',
             pass:"Nayak@7452"
              }
         })

        const mailOptions = {
            from:"biswajit.nayak@kickrtechnology.com",
            to:email,
            subject:"Your Generated Otp",
            text:`Your otp is ${otp}`
        }
        await transporter.sendMail(mailOptions)

    } catch (error) {
        res.status(500).json({
            success:false,
            message:"Server Error"
        })
    }
}

export const verifyOtp = async(req,res)=>{
    try {
        const {email,otp} = req.body

        if(!email || !otp){
            return res.status(402).json({
                success:false,
                message:"You have missed Something"
            })
        }
        const user = await User.findOne({email})

        if(!user){
            return res.status(401).json({
                success:false,
                message:"Invalid Email"
            })
        }
        if(user.otp!==otp || now > user.otpExpires){
            return res.status(401).json({
                success:false,
                message:"Invalid Otp"
            })
        }
       
        await user.save()
        res.status(201).json({
            success:true,
            message:"Otp verified Successfully"
        })
    } catch (error) {
        res.status(501).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}
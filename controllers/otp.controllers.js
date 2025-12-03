import transporter from "../nodemailer.js"

let sendOTP = {}
export const sendOtp = async (req,res)=>{
    try {
        const {email} = req.body

        const otp = Math.floor(100000*Math.random()*900000)
        sendOTP[email]= otp
        await transporter.sendMail({
            from:process.env.USER_EMAIL,
            to:email,
            subject:'Your verification otp',
            text:`Your otp is ${otp}`
        })
        res.status(201).json({
            success:true,
            message:"Otp sent Successfully"
        })

    } catch (error) {
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}
export const verifyOtp = async(req,res)=>{
   try {
     const {email,otp}= req.body
 
     if(!sendOTP[email]){
         return res.status(401).json({
             success:false,
             message:"Invalid email"
         })
     }
     if(sendOTP[email]==otp){
         return res.status(201).json({
             success:true,
             message:"Successfully Verified"
         })
     }
   } catch (error) {
    res.status(500).json({
        success:false,
        message:"Server Error"
    })
   }
}
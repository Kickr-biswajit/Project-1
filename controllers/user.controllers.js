import User from "../models/user.model.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const generateToken = (id)=>{
    return jwt.sign({id},
        process.env.JWT_SECRET,{
            expiresIn:'7d'
        }
    )
}

export const signup = async(req,res)=>{
    const {name,email,password} = req.body
    try {
        if(!name || !email || !password) {
            return res.status(401).json({message:"You have missing Something"})
        }
        if(password.length<6){
           return res.status(401).json({message:"Password must be atleast 6 characters"})
        }
        const user = await User.findOne({email})
        if(user){
            return res.status(401).json({message:"User is alreay exist"})
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const newUser = await User.create({
            name,
            email,
            password:hashedPassword
        })
        res.status(200).json({
            id: newUser._id,
            email: newUser.email,
            name:newUser.name,
            password:newUser.password,
            token:generateToken(newUser._id)
        })

    } catch (error) {
        console.log('Signup Failed',error.message);
        res.status(500).json({
            success:false,
            message:"Internal Server error"
        })
    }
}
export const login = async(req,res)=>{
    const {email,password} = req.body
    try {
        if(!email || !password){
           return res.status(401).json({message:"You have missing somethig"})
        }
        const user = await User.findOne({email})
        if(!user){
           return res.status(401).json({message:"User not Found"})
        }
        const isPasswordCorrect = await bcrypt.compare(password,user.password)
        if(!isPasswordCorrect){
            return res.status(401).json({message:"Invalid Credentials"})
        }

        res.status(200).json({
            id:user._id,
            email:user.email,
            password:user.password,
            token:generateToken(user._id)
        })
        
    } catch (error) {
        console.log("Login Failed",error);
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}
export const checkUser = async(req,res)=>{
    try {
        const userId = req.user._id

        const user = await User.findById(userId).select('-password')
        if(!user){
            return res.status(401).json({
                success:false,
                message:"User Doesnt exist"
            })
        }

    } catch (error) {
        console.log("Server error",error.message);
        res.status(500).json({
            success:false,
            message:"INternal server error"
        })
    }
}

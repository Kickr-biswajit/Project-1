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

export const signup = async()=>{
    const {name,email,password} = req.body
    try {
        if(!name || !email || !password) {
            return res.status(401).json({message:"You have missing Something"})
        }
        if(password<6){
           return res.status(401).json({message:"Password must be atleast 6 characters"})
        }
        const user = await User.findOne({email})
        if(user){
            return res.status(401).json({message:"User is alreay exist"})
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const newUser = new User.create({
            name,
            email,
            password:hashedPassword
        })
        res.status(201).json({
            id: newUser._id,
            email: newUser.email,
            name:newUser.name,
            password:newUser.password,
            token:generateToken(newUser._id)
        })

    } catch (error) {
        console.log('Signup Failed',error);
        res.status(500).json({message:"Server Error"})
    }
}
export const login = async()=>{
    const {email,password} = req.body
    try {
        if(!email || !password){
           return res.status(401).json({message:"You have missing somethig"})
        }
        const user = await User.findById({email})
        if(!user){
           return res.status(401).json({message:"User not Found"})
        }
        const isPasswordCorrect = await bcrypt.compare(user.password,password)
        if(!isPasswordCorrect){
            return res.status(401).json({message:"Invalid Credentials"})
        }
        generateToken(user._id,res)

        res.status(201).json({
            id:user._id,
            name:user.name,
            email:user.email,
            password:user.password
        })
        
    } catch (error) {
        console.log("Login Failed",error);
        res.status(500).json({message:"Server Error"})
    }
}
export const logout = ()=>{

}
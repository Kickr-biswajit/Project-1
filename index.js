import express from 'express'
import dotenv from 'dotenv'
import connectDB from './db.js'
import user from './routes/user.routes.js'
import otp from './routes/otp.routes.js'

const app = express()

dotenv.config()
const PORT = process.env.PORT

app.use(express.json())
app.get('/', (req,res)=>{
    res.send('Backend is running')
})
app.use('/api',user)
app.use('/api/otp',otp)

connectDB()
app.listen(PORT,()=>{
    console.log(`Server is running on port: ${PORT}`);  
})
import express from 'express'
import dotenv from 'dotenv'
import connectDB from './db.js'

const app = express()

dotenv.config()
const PORT = process.env.PORT || 3001

app.use(express.json())
app.get('/', (req,res)=>{
    res.send('Backend is running')
})
app.get('/home',(req,res)=>{
    res.send("Home page")
})
connectDB()
app.listen(PORT,()=>{
    console.log(`Server is running on port: ${PORT}`);  
})
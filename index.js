const express = require('express')
const app = express()

const port = 3001

app.get('/', (req,res)=>{
    res.send('Backend is running')
})
app.get('/home',(req,res)=>{
    res.send("Home page")
})

app.listen(port,()=>{
    console.log(`Server is running on port: ${port}`);  
})
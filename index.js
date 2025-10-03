import express from 'express'
import userRouter from './router/userRouter.js'
import connectDB from "./db/connectionDB.js";
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use('/',userRouter)

app.set("view engine","ejs")
const PORT = process.env.PORT || 3000

connectDB()

app.get('/',(req,res)=>{
    res.redirect('/add')
})

app.listen(PORT,()=>{
    console.log(`Server is started running at http://localhost:${PORT}`);
    
})
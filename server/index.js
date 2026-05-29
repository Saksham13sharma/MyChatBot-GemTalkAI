const express=require('express')
const cors=require('cors')
require('dotenv').config()
const {GoogleGenerativeAI} =require('@google/generative-ai')

const app=express()

//middleware
app.use(cors())
app.use(express.json())

const genAI=new GoogleGenerativeAI(process.env.KEY)
const model=genAI.getGenerativeModel({model:"gemini-2.5-flash"})


//raete api
app.post('/ask',async(req,res)=>{

    // console.log(req.body)
    const {question}=req.body
    const data = await model.generateContent(question)
    const finalData=data.response.text()  

    res.send(
        {
            _status:true, _message:"content found..", finalData
        }
    )
})

app.listen(process.env.PORT,()=>{
    console.log("server is running on ", process.env.PORT)
})
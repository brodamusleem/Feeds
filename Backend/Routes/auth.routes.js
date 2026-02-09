const User  = require('../Models/User')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const secretKey = 'shi**t'
const express = require('express')
const router  = express.Router()

router.post('/register', async (req , res ) => {
    try{
    const {name,email,password } = req.body
    if(!name || !email || !password){
        res.status(404).json({succes:false,message:'Please provide the field above'})
    }
    const hashedPassword = await bcrypt.hash(password,10)
    const user = await User.create({name,email,password:hashedPassword})
    console.log(user)
    
    if(!user){
        res.status(404).json({succes:false,message:'user not created'})
    }
    res.json({succes:true,message:'successfully created account'})
    }catch(err){
        if(err.name === 'SequelizeUniqueConstraintError'){
            return res.status(409).json({succes:false,message:'Email already exist please login'})
        }
        console.log(err)
        res.status(500).json({succes:false,message:'Internal server error'})
    }

})
router.post('/login', async (req,res) => {
    try{
        const {email,password} = req.body
        if(!email || !password)
            return res.status(404).json({succes:false,message:'please provide email and password'})
        const user = await User.findOne({where:{email}})
        console.log(user)
        if(!user)
            return res.status(404).json({succes:false,message:'User not found please register'})
        const valid = await bcrypt.compare(password,user.password)
        if(!valid)
            return res.status(401).json({succes:false,message:'invalid credentials'})
        const token = jwt.sign({id:user.id,email:user.email},secretKey,{expiresIn:"1d"})
        if(token)
            return res.json({succes:true,message:'login successful',token})
    }
    catch(err){
        console.log(err)
        res.status(500).json({succes:false,message:'Internal server error'})
    }
})
module.exports = router
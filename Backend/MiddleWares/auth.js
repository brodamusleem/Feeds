const jwt = require('jsonwebtoken')

module.exports = (req,res,next) => {
    const token = req.headers.authorization?.split(' ')[1]
    console.log(`the token ${token}, and the header`)
    if(!token)
        return res.status(401).json({succes:false,message:'Access denied no token provided'})
    try{
        const decoded = jwt.verify(token,'shi**t')
        req.user = decoded
        next()
        
    }catch(err){
        res.status(400).json({succes:false,message:'Invalid token'})
        console.log(err)
    }
}
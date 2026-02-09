const express = require('express')
const router = express.Router()
const auth = require('../MiddleWares/auth')
const { Comment, User } = require("../index")

router.post('/:postId', auth , async (req,res) => {
    try{
        const {content} = req.body
        const {postId} = req.params
        const comment = await Comment.create({content,postId,userId:req.user.id})
        res.json({succes:true,message:'Comment added  successfully',comment})
    }catch(err){
        console.log(err)
        res.json({status:false,message:'Internal server error'})
    }
})
router.get('/:postId' , async (req , res) => {
    try{
     
const comments = await Comment.findAll({
  where: { postId: req.params.postId },
  include: [
    { 
      model: User, 
      as: "user",      
      attributes: ["id", "name"] 
    }
  ]
});
res.json(comments);
    }
    catch(err) {
        console.log(err)
        res.json({message:'Internal server error'})
    }
})

module.exports = router
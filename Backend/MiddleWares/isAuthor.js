const Post = require('../Models/Post')

module.exports = async (req,res,next) => {
    const post = await Post.findByPk(req.params.id)
    if(!post)
        return res.status(404).json({succes:false,message:'Post not found'})
    if(post.userId !== req.user.id)
        return res.status(403).json({succes:false,message:'Access denied you are not the author'})
    next()
}
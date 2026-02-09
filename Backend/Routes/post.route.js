const express = require("express")
const router = express.Router()
const auth = require("../MiddleWares/auth")
const isAuthor = require("../MiddleWares/isAuthor")
const { Post, User } = require("../index")


router.post("/", auth, async (req, res) => {
  try {
    const { title, content } = req.body;
    const post = await Post.create({ title, content, userId: req.user.id })
    res.json({ success: true, message: "Post created successfully", post })
  } catch (err) { 
    console.error(err)
    res.status(500).json({ success: false, message: "Internal server error" })
  }
})

router.put("/:id", auth, isAuthor, async (req, res) => {
  try {
    const { title, content } = req.body
    const post = await Post.findByPk(req.params.id)
    if (title) post.title = title
    if (content) post.content = content
    await post.save()
    res.json({ success: true, message: "Post updated successfully", post })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: "Internal server error" })
  }
})

router.delete("/:id", auth, isAuthor, async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id)
    if (!post) return res.status(404).json({ success: false, message: "Post not found" })
    await post.destroy()
    res.json({ success: true, message: "Post deleted successfully" })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: "Internal server error" })
  }
})

router.get("/me", auth, async (req, res) => {
  try {
    const posts = await Post.findAll({
  
      where: { userId: req.user.id }, 
      
      include: [{ model: User, as: "user", attributes: ["id", "name"] }], 
      order: [["createdAt", "DESC"]],
    })
    
    res.json({ success: true, posts })
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Internal server error" })
  }
})

router.get("/", async (req, res) => {
  try {
    const page = Number(req.query.page) || 1
    const limit = 5
    const offset = (page - 1) * limit

    const posts = await Post.findAll({
      where: { status: "published" },
      include: [
        { model: User, as: "user", attributes: ["id", "name"] }
      ],
      order: [["createdAt", "DESC"]],
      limit,
      offset,
    })

    res.json({ posts })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: "Internal server error" })
  }
})

router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id, {
      include: [
        { model: User, as: "user", attributes: ["id", "name"] }
      ],
    })
    if (!post) return res.status(404).json({ success: false, message: "Post not found" })
    res.json({ post })
  } catch (err) {
    console.error(err)
    res.status(500).json({ success: false, message: "Internal server error" })
  }
})


module.exports = router

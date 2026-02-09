const express = require("express")
const { Bookmark, Post } = require("../index")
const auth = require("../MiddleWares/auth")

const router = express.Router()

router.post("/:postId/bookmark", auth, async (req, res) => {
  const { postId } = req.params

  const exists = await Bookmark.findOne({
    where: { UserId: req.user.id, PostId: postId },
  })

  if (exists) 
    return res.status(400).json({ message: "Already bookmarked" })

  await Bookmark.create({ UserId: req.user.id, PostId: postId })

  res.json({ message: "Bookmarked" })
});

router.delete("/:postId/bookmark", auth, async (req, res) => {
  await Bookmark.destroy({
    where: { UserId: req.user.id, PostId: req.params.postId },
  })

  res.json({ message: "Bookmark removed" });
})

router.get("/me", auth, async (req, res) => {
  try {
    const bookmarks = await Bookmark.findAll({
      where: { UserId: req.user.id }, 
      include: [
        {
          model: Post,
          as: "post", 
          include: [{ model: User, as: "user", attributes: ["name"] }] 
        }
      ],
    })
    res.json(bookmarks)
  } catch (err) {
    res.status(500).json({ message: "Error fetching bookmarks" })
  }
});

module.exports = router

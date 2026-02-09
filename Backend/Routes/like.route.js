const express = require("express")
const { Like } = require("../Models/Like")
const auth = require("../MiddleWares/auth")

const router = express.Router()

router.post("/:postId/like", auth, async (req, res) => {
  const { postId } = req.params

  const exists = await Like.findOne({
    where: { UserId: req.user.id, PostId: postId },
  })

  if (exists) 
    return res.status(400).json({ message: "Already liked" })

  await Like.create({ UserId: req.user.id, PostId: postId })

  res.json({ message: "Liked" })
});

router.delete("/:postId/like", auth, async (req, res) => {
  const { postId } = req.params

  await Like.destroy({
    where: { UserId: req.user.id, PostId: postId },
  })

  res.json({ message: "Unliked" });
})

router.get("/:postId/likes", async (req, res) => {
  const { Like } = require("../models");
  const count = await Like.count({ where: { PostId: req.params.postId } });
  res.json({ count })
});

module.exports = router

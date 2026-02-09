const sequelize = require("./Config/database")
const User = require("./Models/User")
const Post = require("./Models/Post")
const Comment = require("./Models/Comment")
const Like = require("./Models/Like")
const Bookmark = require("./Models/Bookmark")


User.hasMany(Post, { foreignKey: "userId", as: "posts" })
Post.belongsTo(User, { foreignKey: "userId", as: "user" })


Post.hasMany(Comment, { foreignKey: "postId", as: "comments" })
Comment.belongsTo(Post, { foreignKey: "postId", as: "post" })
User.hasMany(Comment, { foreignKey: "userId", as: "comments" })
Comment.belongsTo(User, { foreignKey: "userId", as: "user" })


User.belongsToMany(Post, { through: Like, as: "likedPosts" })
Post.belongsToMany(User, { through: Like, as: "postLikes" })
User.belongsToMany(Post, { through: Bookmark, as: "bookmarkedPosts" })
Post.belongsToMany(User, { through: Bookmark, as: "postBookmarks" })


Bookmark.belongsTo(User, { foreignKey: 'userId', as: 'user' })
Bookmark.belongsTo(Post, { foreignKey: 'postId', as: 'post' })

module.exports = {
  sequelize,
  User,
  Post,
  Comment,
  Like,
  Bookmark,
}
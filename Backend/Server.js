const express = require('express')
const bodyParser = require('body-parser')
const app = express()
const PORT = process.env.PORT || 3000
const cors = require("cors");
const sequelize = require('./Config/database')
const authRoutes = require('./Routes/auth.routes')
const postRoutes = require('./Routes/post.route')
const commentRoutes = require('./Routes/comment.route')
const likeRoutes = require("./Routes/like.route")
const bookmarkRoutes = require("./Routes/bookmark.route")
app.use(cors({
  origin: "http://localhost:5173", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json())
app.use(bodyParser.json())
app.use('/auth',authRoutes)
app.use('/post',postRoutes)
app.use('/comments',commentRoutes)
app.use("/api", likeRoutes)
app.use("/api", bookmarkRoutes)

app.get('test',(req,res) => {
  res.send('hello its working')
})

sequelize.sync().then(() => {
    console.log('Tables Models Sync Successfully')
    app.listen(PORT,() => {
        console.log(`Server is connected succesfully on port ${PORT}`)
        
    })
})








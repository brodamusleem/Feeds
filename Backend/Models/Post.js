const { DataTypes } = require('sequelize')
const sequelize = require('../Config/database')

const Post = sequelize.define('Post',{
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false 
    },
    title:{
        type:DataTypes.STRING,
        allowNull:false
    },
    content:{
        type:DataTypes.TEXT,
        allowNull:false

    },
    status:{
        type:DataTypes.ENUM('draft','published'),
        defaultValue:'published'
    }
})

module.exports = Post
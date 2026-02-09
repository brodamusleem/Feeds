const sequelize = require('../Config/database')
const {DataTypes } = require('sequelize')

const Comment = sequelize.define('Comment', {
    content:{
        type:DataTypes.TEXT,
        allowNull:false
    }
})
module.exports = Comment
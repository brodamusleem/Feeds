const { Sequelize } = require('sequelize')

const sequelize = new Sequelize({
    database:'BlogDb',
    username:'root',
    password:'',
    dialect:'mysql'
})
sequelize.authenticate().then(() => {
    console.log('Database connected succesfully')
}).catch(err => console.log('could not connect',err))

module.exports = sequelize
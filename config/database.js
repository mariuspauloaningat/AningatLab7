require('dotenv'). config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME, 
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
    host: 'localhost' ,
    dialect: 'mysql',
    }
);
module.exports = sequelize;
//.env file (never commit this!):
// DB_NAME=school_db DB_USER=app_user DB_PASSWORD=secret123